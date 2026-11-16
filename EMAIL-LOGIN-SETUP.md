# Teacher/student email code sign-in

The Account page offers Student and Teacher choices, email code sign-in, password sign-in, and Google sign-in. New accounts choose their account type once. Migration `0008` records the choice in a protected `account_roles` table; later browser metadata edits cannot promote a student. Classroom ownership and enrollment policies enforce access. Teacher registration is self-service, not a staff or administrator certification. See `HUBS-SETUP.md` for migrations through `0010`.

## Enable real email delivery

1. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` for the intended Supabase project, then restart the dev server. Never put a service-role key in browser variables.
2. Enable the Email provider and allow new signups in Supabase Authentication.
3. In Authentication email templates, include `{{ .Token }}` in both the Magic Link and Confirm Signup templates. For example: `<h2>Your Preplira code</h2><p>Enter this code to continue: <strong>{{ .Token }}</strong></p>`. Use the configured OTP expiration and length (the page accepts 6–8 digits).
4. Configure a verified SMTP sender for delivery to real users, including Gmail recipients. Keep SMTP credentials in Supabase settings, never the browser. Review the project's email rate limits and allowed redirect URLs for password confirmation and Google callbacks.
5. Test a new student, a new teacher, and an existing account with real inboxes. Verify wrong/expired codes, resend, and redirect destinations. Requests to log in do not create new accounts; use Create an account first.

The local source package contains no authentication credentials. UI and automated mocked-service tests can run without them, but actual email delivery and a real verified session must be tested against the configured project.

References: https://supabase.com/docs/guides/auth/auth-email-passwordless and https://supabase.com/docs/guides/auth/auth-smtp
