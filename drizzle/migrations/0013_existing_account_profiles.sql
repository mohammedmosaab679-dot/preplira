-- Accounts may have signed in with Google before the application tables existed.
-- Insert missing application records without changing any existing role or profile.
INSERT INTO public.profiles(id,display_name,avatar_url,country)
SELECT u.id,
 coalesce(nullif(u.raw_user_meta_data->>'full_name',''),nullif(u.raw_user_meta_data->>'name',''),split_part(u.email,'@',1)),
 u.raw_user_meta_data->>'avatar_url',
 coalesce(u.raw_user_meta_data->>'country','')
FROM auth.users u
ON CONFLICT(id) DO NOTHING;

INSERT INTO public.account_roles(user_id,account_type)
SELECT u.id,CASE WHEN u.raw_user_meta_data->>'account_type' IN ('teacher','student')
 THEN u.raw_user_meta_data->>'account_type' ELSE NULL END
FROM auth.users u
ON CONFLICT(user_id) DO NOTHING;
