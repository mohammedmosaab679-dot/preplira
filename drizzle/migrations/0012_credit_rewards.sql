CREATE TABLE public.credit_rewards (
 key text PRIMARY KEY,name text NOT NULL,cost integer NOT NULL CHECK(cost>=1000),description text NOT NULL,
 kind text NOT NULL CHECK(kind IN ('pack','frame')),content text NOT NULL
);
CREATE TABLE public.reward_redemptions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 reward_key text NOT NULL REFERENCES public.credit_rewards(key),cost integer NOT NULL,redeemed_at timestamptz NOT NULL DEFAULT now(),UNIQUE(user_id,reward_key)
);
ALTER TABLE public.credit_rewards ENABLE ROW LEVEL SECURITY;ALTER TABLE public.reward_redemptions ENABLE ROW LEVEL SECURITY;
GRANT SELECT(key,name,cost,description,kind) ON public.credit_rewards TO authenticated;
CREATE POLICY "Signed-in users browse reward metadata" ON public.credit_rewards FOR SELECT TO authenticated USING(true);
GRANT SELECT ON public.reward_redemptions TO authenticated;
CREATE POLICY "Users read own redemptions" ON public.reward_redemptions FOR SELECT TO authenticated USING(user_id=auth.uid());
GRANT ALL ON public.credit_rewards,public.reward_redemptions TO service_role;
ALTER TABLE public.profiles ADD COLUMN profile_frame text REFERENCES public.credit_rewards(key);
INSERT INTO public.credit_rewards VALUES
('grammar-rescue','Grammar Rescue Kit',1000,'A printable original grammar reference, error checklist, and worked examples.','pack',$pack$# Grammar Rescue Kit

## Boundaries
Find every subject and main verb. Join two complete clauses with a period, a semicolon, or a comma plus a coordinating conjunction. A comma alone cannot join two complete clauses.
Example: The experiment ended; the researchers recorded the results.

## Agreement
Cross out interrupting phrases and match the verb to the head noun.
Example: The collection of old maps reveals a changing coastline. Collection is singular.

## Modifiers
Place the person or thing being described next to its description.
Example: Examining the sample, the scientist noticed an unusual pattern.

## Transitions
Label the relationship before reading the options: contrast, result, example, addition, or sequence. Prove it from both sentences.

## Your error checklist
- Find the clause skeleton.
- Name the exact rule.
- Eliminate an option for a reason.
- Write one rule in your own words after reviewing a mistake.
$pack$),
('math-field-guide','Math Formula Field Guide',1200,'An original formula sheet, Desmos workflow, and common-error checks.','pack',$pack$# Math Formula Field Guide

## Algebra
Slope = change in y / change in x. A linear function can be written y = mx + b. For a system, substitution and elimination should produce a pair satisfying both original equations.
Example: 2x + 3 = 11 gives x = 4. Substitute to check: 8 + 3 = 11.

## Advanced Math
For ax² + bx + c = 0, use factoring, completing the square, or x = (-b ± sqrt(b² - 4ac))/(2a). The discriminant determines the number of real roots. Check domain restrictions after simplifying rational expressions.

## Data
Percent change = (new - original) / original × 100. Keep the original value in the denominator. Distinguish association from causation.

## Geometry
Circle area = πr². Circumference = 2πr. Right triangles satisfy a² + b² = c². Keep radians and degrees consistent.

## Calculator routine
Predict what a graph should look like. Label variables. Graph both sides when useful, inspect intersections, and verify a candidate solution in the original problem.
$pack$),
('seven-day-sprint','7-Day Sprint Planner',1500,'A printable week of targeted practice, timed work, and error review.','pack',$pack$# Your 7-Day Sprint

Day 1: Take a diagnostic. Record two skills that caused repeated mistakes.
Day 2: Learn one rule for the first weak skill; explain five examples aloud.
Day 3: Practice the second weak skill and write an elimination reason for each option.
Day 4: Mix both skills under a short timer. Revisit all uncertain answers.
Day 5: Complete a timed section and identify where time was lost.
Day 6: Redo missed questions without the solutions. Write a rule for each miss.
Day 7: Review your progress, rest, and plan the next two focus skills.

Daily tracker: Minutes ___ | Correct / attempted ___ | Uncertain ___ | Next useful rule ___
$pack$),
('exam-day-kit','Exam-Day Toolkit',2000,'A focus routine, timing checklist, and printable scratch-work template.','pack',$pack$# Exam-Day Toolkit

## Before the sitting
Check your device, approved testing setup, required identification, arrival plan, and official instructions. Use College Board's current checklist for actual test-day requirements.

## During a module
Read the task. Predict a method. Solve. Check units and the selected answer. If stuck, flag it and move forward while the module is still open.

## Scratch-work template
Question ___ | Given ___ | Find ___ | Method ___ | Check ___

## Reset routine
Relax your shoulders. Take one slow breath. Start the next question without replaying the last one.

This is original preparation guidance, not an official College Board document or a score guarantee.
$pack$),
('champion-frame','Champion Profile Frame',2500,'Equip a gold champion frame around your avatar on the credit leaderboard.','frame','Champion frame unlocked. Equip this reward to display its gold border on the rankings.'),
('thirty-day-builder','30-Day Score Builder',3000,'A printable four-week study system with review and accountability trackers.','pack',$pack$# 30-Day Score Builder

Week 1: Diagnose, choose two focus skills, and learn the methods behind them. Use short untimed sets and explain every answer.
Week 2: Mix the focus skills with familiar topics. Track confident answers separately from guesses. Return to misses after one, three, and seven days.
Week 3: Add timed modules and pacing reviews. Practice choosing when to flag and return. Review calculator use, units, and passage evidence.
Week 4: Take a full practice sitting, review recurring mistakes, and reduce avoidable errors. In the final days, prioritize sleep, setup, and light recall.
Days 29–30: Audit your error log and plan the next month from actual performance.

Daily record: Date ___ | Focus ___ | Minutes ___ | Evidence of improvement ___ | Next step ___
Weekly record: Most repeated error ___ | Rule I can now explain ___ | Practice to repeat ___
$pack$);

CREATE FUNCTION public.redeem_credit_reward(_key text) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE reward public.credit_rewards;balance integer;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=auth.uid() AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(auth.uid()::text,1));
 SELECT credits INTO balance FROM public.profiles WHERE id=auth.uid() FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 SELECT * INTO reward FROM public.credit_rewards WHERE key=_key;
 IF NOT FOUND THEN RAISE EXCEPTION 'Reward not found';END IF;
 IF EXISTS(SELECT 1 FROM public.reward_redemptions WHERE user_id=auth.uid() AND reward_key=_key) THEN RETURN balance;END IF;
 IF balance<reward.cost THEN RAISE EXCEPTION 'Not enough credits';END IF;
 INSERT INTO public.reward_redemptions(user_id,reward_key,cost) VALUES(auth.uid(),_key,reward.cost);
 UPDATE public.profiles SET credits=credits-reward.cost,updated_at=now() WHERE id=auth.uid() RETURNING credits INTO balance;
 RETURN balance;
END $$;
CREATE FUNCTION public.open_credit_reward(_key text) RETURNS text LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.reward_redemptions WHERE user_id=auth.uid() AND reward_key=_key) THEN RAISE EXCEPTION 'Redeem this reward first';END IF;
 RETURN (SELECT content FROM public.credit_rewards WHERE key=_key);
END $$;
CREATE FUNCTION public.equip_credit_frame(_key text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.reward_redemptions x JOIN public.credit_rewards r ON r.key=x.reward_key WHERE x.user_id=auth.uid() AND r.key=_key AND r.kind='frame') THEN RAISE EXCEPTION 'Redeem this frame first';END IF;
 UPDATE public.profiles SET profile_frame=_key WHERE id=auth.uid();
END $$;
CREATE FUNCTION public.student_credit_leaderboard() RETURNS TABLE(id uuid,display_name text,country text,lifetime_credits integer,credits integer,profile_frame text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT p.id,p.display_name,p.country,p.lifetime_credits,p.credits,p.profile_frame FROM public.profiles p
 JOIN public.account_roles r ON r.user_id=p.id WHERE r.account_type='student'
 ORDER BY p.lifetime_credits DESC,p.created_at ASC,p.id LIMIT 100;
$$;
REVOKE ALL ON FUNCTION public.redeem_credit_reward(text),public.open_credit_reward(text),public.equip_credit_frame(text),public.student_credit_leaderboard() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.redeem_credit_reward(text),public.open_credit_reward(text),public.equip_credit_frame(text),public.student_credit_leaderboard() TO authenticated;

-- Bring legacy duel bonuses under the same rolling 500-credit cap.
CREATE OR REPLACE FUNCTION public.complete_challenge(_challenge_id uuid,_opponent_id uuid,_name text,_score integer,_seconds integer)
RETURNS public.challenges LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c public.challenges;winner uuid;lock_user uuid;BEGIN
 SELECT * INTO c FROM public.challenges WHERE id=_challenge_id FOR UPDATE;
 IF NOT FOUND OR c.status<>'open' OR c.creator_id=_opponent_id THEN RAISE EXCEPTION 'Challenge cannot be completed';END IF;
 IF _score<0 OR _score>6 OR _seconds<0 OR _seconds>7200 THEN RAISE EXCEPTION 'Invalid result';END IF;
 FOR lock_user IN SELECT unnest(ARRAY[c.creator_id,_opponent_id]) ORDER BY 1 LOOP PERFORM pg_advisory_xact_lock(hashtextextended(lock_user::text,1));END LOOP;
 winner:=CASE WHEN _score>c.creator_score THEN _opponent_id WHEN _score<c.creator_score THEN c.creator_id ELSE NULL END;
 UPDATE public.challenges SET opponent_id=_opponent_id,opponent_name=left(_name,60),opponent_score=_score,opponent_seconds=_seconds,winner_id=winner,status='done',completed_at=now() WHERE id=c.id RETURNING * INTO c;
 IF winner IS NULL THEN
  PERFORM public.award_practice_credits(c.creator_id,'legacy-draw:'||c.id::text,c.reward/2);
  PERFORM public.award_practice_credits(_opponent_id,'legacy-draw:'||c.id::text,c.reward/2);
 ELSE PERFORM public.award_practice_credits(winner,'legacy-win:'||c.id::text,c.reward);END IF;
 RETURN c;
END $$;
