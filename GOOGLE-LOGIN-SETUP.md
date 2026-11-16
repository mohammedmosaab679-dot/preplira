# Google login for Preplira

The website now uses Supabase's Google OAuth flow directly, preserving the selected Student/Teacher role and return destination. Only basic identity scopes are requested: openid, email and profile. Initiation errors are displayed and the button can be retried.

The live Supabase Google provider is ON. The owner configured a Google OAuth Web client and the local redirect addresses. After installing migrations0000–0013, the existing Google student account completed role verification and reached /dashboard. Student Google login has been verified end-to-end. No trial or paid Google Cloud service was enabled. The steps below are retained for reference; do not recreate the existing setup.

1. Leave the Cloud free-trial billing page. Open https://console.cloud.google.com/projectcreate and create a project called Preplira. Google's sign-in codelab describes this project setup as free.
2. In Google Auth Platform, choose Get started if prompted. Use Preplira as the app name and the owner's real support/contact email. Use an External audience for public users. If the app is in Testing, add the Google accounts that will test it.
3. Under Clients, create a Web application OAuth client. Use only the basic identity scopes.
4. Authorized JavaScript origins for local testing: http://127.0.0.1:5173 and http://localhost:5173.
5. Authorized redirect URI: https://qxhlylmtboeqiadtyryy.supabase.co/auth/v1/callback.
6. Copy the Client ID and Client secret privately into the Google provider in Supabase Authentication > Sign In / Providers, then enable and save it. Keep the secret out of chat, source code and browser VITE settings.
7. In Supabase Authentication > URL Configuration, allow http://127.0.0.1:5173/auth** and http://localhost:5173/auth**. These narrow patterns cover the returnTo query. Set the actual Site URL. Add the actual HTTPS production origin and /auth redirect when publishing.
8. Test Continue with Google using an approved Google test account. Check Student and Teacher destinations and preservation of an existing account's immutable role. Complete Google's audience/branding requirements before public launch.

Do not enable unrelated paid Google Cloud products. Google's OAuth client setup is separate from paid Cloud hosting. The Supabase server key cannot change hosted provider settings; the owner must configure Google in the dashboard.

Validation: 10 auth tests passed, TypeScript check passed, production build passed. Live Google student authentication was verified after database initialization.

Official references:
- https://codelabs.developers.google.com/codelabs/sign-in-with-google-button
- https://supabase.com/docs/guides/auth/social-sign-in/auth-google
- https://supabase.com/docs/guides/auth/redirect-urls
