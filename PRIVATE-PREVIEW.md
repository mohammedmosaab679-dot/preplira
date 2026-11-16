# Private preview

Preview URL: **https://preview.thesatenglishlab.com**

The registered domain in the connected account is `thesatenglishlab.com`. The preview uses that domain's `preview` subdomain.

## Admin sign-in

Cloudflare Access protects the entire `the-sat-english-lab` Worker, including its custom domain, Workers URL, and any future version preview URLs. The approved-viewer policy allows the owner and three explicitly added viewers. Sessions last eight hours. Exact viewer addresses are managed in Cloudflare Access, not in the source package.

Use an approved email address to request a one-time login code, or use the existing Cloudflare sign-in method for the owner. The site does not store a separate shared admin password. A Cloudflare Access sign-in grants access to the private website preview; student sign-in is a separate application feature.

Access application: `The SAT English Lab — Admin Preview`  
Application ID: `4e64ffbf-9663-4b75-9aca-7f44fffd425f`  
Worker ID: `34d978bb495241e1b219f2fb621ebcb9`  
Account ID: `51ed19ebc29361f6a863e239e22db7d8`

The existing root-domain website and IONOS email records were preserved. Only the preview hostname was attached to the Worker.

## Redeploy

The connected Cloudflare integration can manage this Worker. For a manual deployment from an authorized local machine:

```sh
npm ci
npx wrangler login
export CLOUDFLARE_ACCOUNT_ID=51ed19ebc29361f6a863e239e22db7d8
npm run deploy:preview
```

Nitro generates `.output/server/wrangler.json` and deploys the server modules with an `ASSETS` binding for `.output/public`. Keep the worker-wide Access application in place when redeploying. Do not add a Bypass or Everyone policy to this private preview.

## Backend features

Lessons, local study progress, practice, and the exam simulator are available without a student backend. This deployment does not have Supabase or Stripe credentials configured. Student accounts, cloud-saved progress, classroom data, AI services, and payment checkout must be connected and verified before a public launch. Pro is priced at **USD $7.99/month** in the application and checkout validation.

Never put service-role keys, AI API keys, Stripe secret keys, or deployment credentials in `VITE_` variables or committed files. Follow `LAUNCH-GUIDE.md` for backend migrations and billing setup.

The existing Desmos key is a trial key suitable for this private prototype. Before a public commercial launch, configure the appropriate owner-managed Desmos API key through `VITE_DESMOS_API_KEY`. The calculator loader allows 45 seconds for slower connections and provides Retry and an official calculator link on failure.

## Verification

Before sharing the preview, verify that signed-out requests to both preview domains redirect to Cloudflare Access, including direct JavaScript and image asset requests. Only the approved-viewer email Allow policy should remain; remove temporary testing policies.

## October 16 growth build

Active Worker version: `c16e0a6b-55f0-448f-85ae-46292e5e8b0b`  
Deployment: `3a245ad2-a64d-4510-8cd3-d5e3597c0713`

Verification: 129 tests passed before deployment; 20 real-router tests passed afterward (including two additional dashboard/classroom checks, for 131 tests total). Type checking, production build, and Wrangler dry run passed. Live validation passed 21 checks: nine authenticated pages, six matching deployed asset hashes, and six signed-out Access redirects. Temporary verification policy and token were deleted; only the approved-viewer policy remains. Camera/fullscreen behavior still needs a real-device browser check. See `TEACHER-PARTNERSHIPS.md` for backend requirements and the limits of cohort, tutor, and rehearsal features.
