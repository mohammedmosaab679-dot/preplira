-- Competitive sessions and credits are controlled by trusted server functions.
ALTER TABLE public.profiles ADD COLUMN lifetime_credits integer NOT NULL DEFAULT 0;
UPDATE public.profiles SET lifetime_credits=greatest(credits,0);
CREATE FUNCTION public.track_lifetime_credits() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN NEW.lifetime_credits:=OLD.lifetime_credits+greatest(0,NEW.credits-OLD.credits);RETURN NEW;END $$;
CREATE TRIGGER track_lifetime_credits BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.track_lifetime_credits();
REVOKE INSERT,DELETE ON public.profiles FROM authenticated;

CREATE TABLE public.competition_rooms (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),host_id uuid NOT NULL REFERENCES auth.users(id),
 mode text NOT NULL CHECK(mode IN ('full','rain')),solo boolean NOT NULL,join_code text NOT NULL UNIQUE,
 status text NOT NULL DEFAULT 'lobby' CHECK(status IN ('lobby','active','finished','cancelled')),
 starts_at timestamptz,ends_at timestamptz,created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.competition_papers(room_id uuid PRIMARY KEY REFERENCES public.competition_rooms(id) ON DELETE CASCADE,questions jsonb NOT NULL);
CREATE TABLE public.competition_players (
 room_id uuid NOT NULL REFERENCES public.competition_rooms(id) ON DELETE CASCADE,user_id uuid NOT NULL REFERENCES auth.users(id),
 display_name text NOT NULL,ready boolean NOT NULL DEFAULT false,answers jsonb NOT NULL DEFAULT '{}',
 correct integer NOT NULL DEFAULT 0,answered integer NOT NULL DEFAULT 0,next_index integer NOT NULL DEFAULT 0,
 finished_at timestamptz,credits_awarded integer NOT NULL DEFAULT 0,bonus_settled boolean NOT NULL DEFAULT false,joined_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(room_id,user_id)
);
ALTER TABLE public.competition_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_players ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.competition_rooms,public.competition_papers,public.competition_players TO service_role;
CREATE INDEX ON public.competition_players(user_id,joined_at DESC);

CREATE FUNCTION public.create_competition_room(_user_id uuid,_mode text,_solo boolean,_join_code text,_questions jsonb) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE room_id uuid;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=_user_id AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text,3));
 IF (SELECT count(*) FROM public.competition_players WHERE user_id=_user_id AND joined_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'You can enter up to 10 competitive sessions per day';END IF;
 IF _mode NOT IN ('full','rain') OR jsonb_typeof(_questions)<>'array' OR jsonb_array_length(_questions)<1 OR (_mode='full' AND jsonb_array_length(_questions)<>98) THEN RAISE EXCEPTION 'Invalid paper';END IF;
 INSERT INTO public.competition_rooms(host_id,mode,solo,join_code) VALUES(_user_id,_mode,_solo,_join_code) RETURNING id INTO room_id;
 INSERT INTO public.competition_papers VALUES(room_id,_questions);
 INSERT INTO public.competition_players(room_id,user_id,display_name,ready) SELECT room_id,_user_id,left(coalesce(nullif(display_name,''),'Student'),60),_solo FROM public.profiles WHERE id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 IF _solo THEN UPDATE public.competition_rooms SET status='active',starts_at=now()+interval '5 seconds',ends_at=now()+interval '5 seconds'+CASE WHEN _mode='rain' THEN interval '10 minutes' ELSE interval '144 minutes' END WHERE id=room_id;END IF;
 RETURN room_id;
END $$;
CREATE FUNCTION public.join_competition_room(_user_id uuid,_join_code text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=_user_id AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 SELECT * INTO r FROM public.competition_rooms WHERE join_code=upper(trim(_join_code)) FOR UPDATE;
 IF NOT FOUND OR r.solo OR r.created_at<now()-interval '24 hours' THEN RAISE EXCEPTION 'Room code is invalid or expired';END IF;
 IF EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RETURN r.id;END IF;
 IF r.status<>'lobby' OR (SELECT count(*) FROM public.competition_players WHERE room_id=r.id)>=2 THEN RAISE EXCEPTION 'This room has started or is full';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text,3));
 IF (SELECT count(*) FROM public.competition_players WHERE user_id=_user_id AND joined_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'Daily session limit reached';END IF;
 INSERT INTO public.competition_players(room_id,user_id,display_name) SELECT r.id,_user_id,left(coalesce(nullif(display_name,''),'Student'),60) FROM public.profiles WHERE id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 RETURN r.id;
END $$;
CREATE FUNCTION public.ready_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 PERFORM 1 FROM public.competition_rooms WHERE id=_room_id AND status='lobby' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Room is no longer waiting';END IF;
 UPDATE public.competition_players SET ready=true WHERE room_id=_room_id AND user_id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Join this room first';END IF;
END $$;
CREATE FUNCTION public.start_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.host_id<>_user_id OR r.status<>'lobby' THEN RAISE EXCEPTION 'Only the host can start a waiting room';END IF;
 IF (SELECT count(*) FROM public.competition_players WHERE room_id=r.id AND ready)=2 THEN
 UPDATE public.competition_rooms SET status='active',starts_at=now()+interval '5 seconds',ends_at=now()+interval '5 seconds'+CASE WHEN mode='rain' THEN interval '10 minutes' ELSE interval '144 minutes' END WHERE id=r.id;
 ELSE RAISE EXCEPTION 'Both players must join and be ready';END IF;
END $$;
CREATE FUNCTION public.save_competition_answer(_user_id uuid,_room_id uuid,_index integer,_picked text,_correct boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;elapsed numeric;allowed_from integer;allowed_count integer;previous_correct integer;total integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status<>'active' OR now()<r.starts_at OR now()>=r.ends_at THEN RAISE EXCEPTION 'This answer arrived outside the session timer';END IF;
 SELECT * INTO p FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id FOR UPDATE;
 IF NOT FOUND OR p.finished_at IS NOT NULL THEN RAISE EXCEPTION 'This player cannot submit answers';END IF;
 SELECT jsonb_array_length(questions) INTO total FROM public.competition_papers WHERE room_id=r.id;
 IF _index<0 OR _index>=total OR char_length(_picked)>100 THEN RAISE EXCEPTION 'Invalid answer';END IF;
 IF r.mode='rain' THEN
  IF _index<>p.next_index THEN RAISE EXCEPTION 'Answer the next question only';END IF;
 ELSE
  elapsed:=extract(epoch FROM now()-r.starts_at);
  IF elapsed<1920 THEN allowed_from:=0;allowed_count:=27;
  ELSIF elapsed<3840 THEN allowed_from:=27;allowed_count:=27;
  ELSIF elapsed<4440 THEN RAISE EXCEPTION 'The exam is on break';
  ELSIF elapsed<6540 THEN allowed_from:=54;allowed_count:=22;
  ELSE allowed_from:=76;allowed_count:=22;END IF;
  IF _index<allowed_from OR _index>=allowed_from+allowed_count THEN RAISE EXCEPTION 'That module is closed';END IF;
 END IF;
 previous_correct:=CASE WHEN coalesce((p.answers->_index::text->>'correct')::boolean,false) THEN 1 ELSE 0 END;
 UPDATE public.competition_players SET answers=jsonb_set(answers,ARRAY[_index::text],jsonb_build_object('picked',_picked,'correct',_correct),true),
 correct=correct+CASE WHEN _correct THEN 1 ELSE 0 END-previous_correct,
 answered=answered+CASE WHEN answers ? _index::text THEN 0 ELSE 1 END,
 next_index=CASE WHEN r.mode='rain' THEN next_index+1 ELSE next_index END WHERE room_id=r.id AND user_id=_user_id;
END $$;
CREATE FUNCTION public.finish_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;entry public.competition_players;before_credits integer;after_credits integer;points integer;best integer;winners integer;bonus integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status NOT IN ('active','finished') OR now()<r.starts_at THEN RAISE EXCEPTION 'Session has not started';END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RAISE EXCEPTION 'Join this room first';END IF;
 -- All credit locks are taken in a stable order, including when both friends finish together.
 FOR entry IN SELECT * FROM public.competition_players WHERE room_id=r.id ORDER BY user_id LOOP PERFORM pg_advisory_xact_lock(hashtextextended(entry.user_id::text,1));END LOOP;
 UPDATE public.competition_players SET finished_at=now() WHERE room_id=r.id AND finished_at IS NULL AND (user_id=_user_id OR now()>=r.ends_at);
 FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND finished_at IS NOT NULL LOOP
  points:=least(CASE WHEN r.mode='rain' THEN 150 ELSE 300 END,p.correct*CASE WHEN r.mode='rain' THEN 5 ELSE 10 END);
  SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
  SELECT public.award_practice_credits(p.user_id,'arena-base:'||r.id::text,points) INTO after_credits;
  UPDATE public.competition_players SET credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND finished_at IS NULL) THEN
  SELECT max(correct) INTO best FROM public.competition_players WHERE room_id=r.id;
  SELECT count(*) INTO winners FROM public.competition_players WHERE room_id=r.id AND correct=best;
  FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND NOT bonus_settled LOOP
   bonus:=CASE WHEN r.solo OR best<=0 OR p.correct<>best THEN 0 ELSE (CASE WHEN r.mode='rain' THEN 20 ELSE 40 END)/winners END;
   SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
   SELECT public.award_practice_credits(p.user_id,'arena-bonus:'||r.id::text,bonus) INTO after_credits;
   UPDATE public.competition_players SET bonus_settled=true,credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
  END LOOP;
  UPDATE public.competition_rooms SET status='finished' WHERE id=r.id;
 END IF;
END $$;
REVOKE ALL ON FUNCTION public.create_competition_room(uuid,text,boolean,text,jsonb),public.join_competition_room(uuid,text),public.ready_competition(uuid,uuid),public.start_competition(uuid,uuid),public.save_competition_answer(uuid,uuid,integer,text,boolean),public.finish_competition(uuid,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.create_competition_room(uuid,text,boolean,text,jsonb),public.join_competition_room(uuid,text),public.ready_competition(uuid,uuid),public.start_competition(uuid,uuid),public.save_competition_answer(uuid,uuid,integer,text,boolean),public.finish_competition(uuid,uuid) TO service_role;
