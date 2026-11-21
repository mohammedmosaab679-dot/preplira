// Deploy with: supabase functions deploy create-checkout
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";
import { bestCreditDiscount, validCreditCoupon } from "../_shared/credit-discount.ts";
import { isProMonthlyPrice } from "../_shared/pro-price.ts";
const site = Deno.env.get("PUBLIC_SITE_URL") ?? "https://thesatenglishlab.com";
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);
async function handle(req: Request): Promise<Response> {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const bearer = req.headers.get("Authorization");
  if (!bearer) return new Response("Authentication required", { status: 401 });
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: bearer } },
  });
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user) return new Response("Invalid session", { status: 401 });
  const priceId = Deno.env.get("STRIPE_PRO_PRICE_ID");
  if (!priceId) return new Response("Subscription price not configured", { status: 503 });
  try {
    const price = await stripe.prices.retrieve(priceId);
    if (!isProMonthlyPrice(price))
      throw new Error("Stripe price must be active, USD $7.99 per month");
    const profile = await admin
      .from("profiles")
      .select("lifetime_credits,store_pro_discount")
      .eq("id", user.id)
      .single();
    if (profile.error) throw new Error("Could not verify earned-credit discount");
    const percentage = bestCreditDiscount(
      profile.data.lifetime_credits,
      profile.data.store_pro_discount,
    );
    const eligible = percentage > 0;
    const couponId = Deno.env.get(`STRIPE_CREDITS_COUPON_${percentage}_ID`);
    if (eligible) {
      if (!couponId)
        throw new Error(
          "Your earned discount is unlocked; discounted billing is not configured yet.",
        );
      const coupon = await stripe.coupons.retrieve(couponId);
      if (
        !validCreditCoupon(
          coupon,
          typeof price.product === "string" ? price.product : price.product.id,
          percentage,
        )
      )
        throw new Error("The earned discount must be a valid ongoing coupon for Pro.");
    }
    const { data: existing } = await admin
      .from("pro_subscriptions")
      .select("stripe_customer_id,status,current_period_end")
      .eq("user_id", user.id)
      .maybeSingle();
    if (
      existing &&
      ["active", "trialing"].includes(existing.status) &&
      new Date(existing.current_period_end).getTime() > Date.now()
    )
      return Response.json({ alreadyPro: true });
    let customer = existing?.stripe_customer_id as string | undefined;
    if (!customer) {
      const c = await stripe.customers.create({
        email: user.email,
        metadata: { user_id: user.id },
      });
      customer = c.id;
      await admin
        .from("pro_subscriptions")
        .upsert({ user_id: user.id, stripe_customer_id: customer, status: "inactive" });
    }
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer,
      ...(eligible ? { discounts: [{ coupon: couponId! }] } : {}),
      line_items: [{ price: priceId, quantity: 1 }],
      client_reference_id: user.id,
      success_url: `${site}/pro?checkout=success`,
      cancel_url: `${site}/pro?checkout=canceled`,
      subscription_data: { metadata: { user_id: user.id } },
    });
    return Response.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return Response.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 },
    );
  }
}
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const res = await handle(req);
  Object.entries(cors).forEach(([k, v]) => res.headers.set(k, v));
  return res;
});
