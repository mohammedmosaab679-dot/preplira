# Preplira: connect accounts and payments

Current project is connected and migrations0000–0013 are installed. Google student login was verified in the browser. Do not rerun the fresh-project setup SQL on this initialized project. The instructions below are reference steps for setup.

Supabase saves accounts, courses, files, homework, competitions and credits. The payment provider collects money for Pro. These are two separate connections.

## First: make your Supabase project

1. Open https://supabase.com/dashboard and sign in.
2. Click New project. If it asks you to create an organization first, use Preplira as its name.
3. Name the project Preplira.
4. Make a database password and keep it private.
5. Choose a region and create the project. Wait until its dashboard opens.

## Next: connect the local website

1. In the project, click Connect to find its Project URL. It looks like https://your-project.supabase.co.
2. In Settings > API Keys, find the Publishable key and the server Secret key. Keep the Secret key private. The older anon/service_role keys are also supported by the local setup helper.
3. In the website folder, right-click CONNECT-SUPABASE.ps1 and choose Run with PowerShell. Paste the Project URL, the Publishable key, and the Secret key when asked. The secret input is hidden; that is normal. It saves the connection into .env.local while keeping the existing OpenAI settings.
4. Restart the local preview server after saving the settings. Tell your coding assistant that you have saved the Supabase connection. Do not paste passwords or secret keys into chat.

If Windows blocks the helper, don't change computer-wide security settings. Your coding assistant can help you enter the values into .env.local instead. Never put the secret/service_role key into a VITE variable.

## If PowerShell says scripts are disabled

Keep the security setting unchanged. Use CONNECT-SUPABASE.mjs with the already installed Node runtime instead. In the existing PowerShell window, run:

```powershell
& "$env:LOCALAPPDATA\SAT-Lab-Preview\node-v22.16.0-win-x64\node.exe" "C:\Users\moham\OneDrive\Documents\ChatGPT\The SAT Lab\The-SAT-English-Lab\CONNECT-SUPABASE.mjs"
```

This helper is set to the new project qxhlylmtboeqiadtyryy, so the URL is already filled in. Paste the Publishable key and then the Secret key at the two private prompts. Neither input is echoed. It preserves existing OpenAI settings in .env.local. Saving credentials is only the connection step; the tables, email settings and live tests still remain. Do not paste keys in chat.

## Create the database tables

For the NEW empty Preplira project:

1. In Supabase, open SQL Editor > New query.
2. Open SUPABASE-SETUP.sql from the website folder.
3. Copy its text into the SQL Editor and click Run. This installs the actual migrations0000–0012 in order. The file is for a new empty project and should not be rerun over an already migrated project.
4. Check that the query finishes successfully. Then test a teacher account and a student account.

## Let login emails reach Gmail

1. In Supabase Authentication, enable Email sign-in and new signups.
2. In email templates, put {{ .Token }} into the Magic Link and Confirm Signup email bodies. Example: Your Preplira code is {{ .Token }}.
3. Set up a verified SMTP sender in Supabase for real public email delivery. Supabase's default sender is for limited testing and is not the production email setup.
4. Under URL Configuration, allow http://127.0.0.1:5173/auth and the actual local preview URL if it differs. Set the final public Site URL and /auth redirect after hosting is chosen.
5. Keep SMTP credentials in Supabase settings, not website code. Test wrong codes, resend and successful login with real inboxes.

## Payments for this Egyptian business

As checked16November2026, Egypt is not listed for normal Stripe merchant accounts at https://stripe.com/global. The existing Stripe code cannot by itself make an Egyptian business eligible. Don't choose a different country unless the business actually meets that country's requirements.

A practical next option is Paymob, which offers Egyptian online payments and recurring subscriptions:

1. Open https://egypt.paymob.com/portal/en/register.
2. Create your merchant account using the business's real details.
3. Select online website payments and request recurring subscriptions for Preplira Pro.
4. Complete the provider's verification and confirm currencies, fees and recurring-payment eligibility directly with them.
5. Once a test merchant account is ready, the coding assistant needs to adapt checkout, verified payment webhooks, cancellation and the earned20%discount to Paymob. Paymob is NOT integrated yet; the existing payment functions are Stripe-specific.
6. Test payments and membership expiry before enabling real charges.

Kashier is another Egyptian option with recurring-payment APIs: https://www.kashier.io/subscriptions. Choose one provider before adapting payment code.

## If a genuine Stripe-supported business is used later

1. Use a Stripe sandbox/test account first.
2. Create product Preplira Pro, recurring USD7.99/month (the current code validates that exact base price).
3. Create an ongoing20%coupon for the5000-lifetime-credit milestone. The code requires20percent off and durationforever.
4. Set Supabase Edge secrets STRIPE_SECRET_KEY,STRIPE_PRO_PRICE_ID,STRIPE_CREDITS_COUPON_ID,PUBLIC_SITE_URL. Set STRIPE_WEBHOOK_SECRET after creating the webhook endpoint.
5. Deploy create-checkout,create-billing-portal,apply-credit-discount, and stripe-webhook (only the webhook disables JWT verification; it verifies Stripe's signature).
6. In Stripe, register https://YOUR_PROJECT.supabase.co/functions/v1/stripe-webhook for checkout.session.completed and customer.subscription.created/updated/deleted. Configure the billing portal.
7. Verify checkout grants Pro only after the trusted webhook, cancellation/expiry, and both new/existing subscriber earned discounts. Do not use live charges to test the basic connection.

## Current branding

The site is named Preplira. The logo keeps the original cream/orange circular book/cap/pencil design with the new word Preplira. Branding does not purchase a new domain or move existing hosting. Existing domain addresses remain until the owner chooses the final domain; update canonical/sitemap/social URLs and PUBLIC_SITE_URL at that point.

Official instructions:
- https://supabase.com/docs/guides/getting-started/api-keys
- https://supabase.com/docs/guides/api/quickstart
- https://supabase.com/docs/guides/auth/auth-email-passwordless
- https://supabase.com/docs/guides/auth/auth-smtp
- https://stripe.com/global
- https://support.stripe.com/questions/how-to-create-products-and-prices
- https://www.paymob.com/en/subscriptions
