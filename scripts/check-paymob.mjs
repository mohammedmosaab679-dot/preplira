import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { pathToFileURL } from "node:url";

const origin = "https://accept.paymob.com";
const planPath = "/api/acceptance/subscription-plans";

function positiveInteger(value) {
  return /^\d+$/.test(value ?? "") && Number.isSafeInteger(Number(value)) && Number(value) > 0;
}

async function readResponse(response, operation) {
  if (!response.ok) throw new Error(`${operation} returned HTTP ${response.status}.`);
  return response.json();
}

export async function checkPaymobSetup(env, request = fetch) {
  const apiKey = env.PAYMOB_API_KEY?.trim();
  if (!apiKey) throw new Error("PAYMOB_API_KEY is missing from the local server configuration.");
  const tokenResponse = await request(new URL("/api/auth/tokens", origin), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: apiKey }),
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });
  const { token } = await readResponse(tokenResponse, "Paymob authentication");
  if (typeof token !== "string" || !token) throw new Error("Paymob did not return an auth token.");

  const headers = { Authorization: `Bearer ${token}` };
  const planId = env.PAYMOB_TEST_PLAN_ID?.trim();
  if (planId && !positiveInteger(planId))
    throw new Error("PAYMOB_TEST_PLAN_ID must be a positive integer.");

  for (let page = 1; page <= 50; page++) {
    const url = new URL(planPath, origin);
    if (page > 1) url.searchParams.set("page", String(page));
    const response = await request(url, {
      headers,
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    const result = await readResponse(response, "Paymob subscription plan lookup");
    if (!Array.isArray(result.results))
      throw new Error("Paymob did not return a subscription plan list.");

    if (!planId) return { authenticated: true, subscriptionPlansAccessible: true };
    const plan = result.results.find((item) => String(item.id) === planId);
    if (plan) {
      return {
        authenticated: true,
        subscriptionPlansAccessible: true,
        planFound: true,
        active: plan.is_active === true,
        billingIntervalDays: plan.frequency,
        usesFirstPaymentForRenewals: plan.use_transaction_amount === true,
      };
    }
    if (!result.next)
      return { authenticated: true, subscriptionPlansAccessible: true, planFound: false };
  }
  throw new Error("Paymob plan lookup exceeded 50 pages. Check the plan ID in the dashboard.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const local = new URL("../.env.local", import.meta.url);
  const env = {
    ...(existsSync(local) ? parseEnv(readFileSync(local, "utf8")) : {}),
    ...process.env,
  };
  try {
    const result = await checkPaymobSetup(env);
    console.log(JSON.stringify(result, null, 2));
    if (result.planFound === false) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
