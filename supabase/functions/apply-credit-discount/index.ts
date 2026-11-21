import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2";
import {
  bestCreditDiscount,
  STORE_PRO_DISCOUNTS,
  validCreditCoupon,
} from "../_shared/credit-discount.ts";
import { isProMonthlyPrice } from "../_shared/pro-price.ts";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const authorization = req.headers.get("Authorization");
    if (!authorization) return json({ error: "Authentication required" }, 401);
    const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authorization } },
    });
    const {
      data: { user },
      error,
    } = await client.auth.getUser();
    if (error || !user) return json({ error: "Invalid session" }, 401);
    const admin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const profile = await admin
      .from("profiles")
      .select("lifetime_credits,store_pro_discount")
      .eq("id", user.id)
      .single();
    if (profile.error) throw new Error("Could not check earned credits");
    const percentage = bestCreditDiscount(
      profile.data.lifetime_credits,
      profile.data.store_pro_discount,
    );
    if (!percentage) return json({ eligible: false, applied: false });
    const record = await admin
      .from("pro_subscriptions")
      .select("stripe_subscription_id,status")
      .eq("user_id", user.id)
      .maybeSingle();
    if (record.error) throw new Error("Could not check subscription");
    if (
      !record.data?.stripe_subscription_id ||
      !["active", "trialing"].includes(record.data.status)
    )
      return json({ eligible: true, applied: false });
    const couponId = Deno.env.get(`STRIPE_CREDITS_COUPON_${percentage}_ID`),
      priceId = Deno.env.get("STRIPE_PRO_PRICE_ID");
    if (!couponId || !priceId) throw new Error("Discounted billing is not configured yet");
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
    const price = await stripe.prices.retrieve(priceId),
      coupon = await stripe.coupons.retrieve(couponId);
    if (
      !isProMonthlyPrice(price) ||
      !validCreditCoupon(
        coupon,
        typeof price.product === "string" ? price.product : price.product.id,
        percentage,
      )
    )
      throw new Error("Pro needs a valid ongoing coupon");
    const subscription = await stripe.subscriptions.retrieve(record.data.stripe_subscription_id, {
      expand: ["discounts"],
    });
    if (
      subscription.metadata.user_id !== user.id ||
      !subscription.items.data.every((item) => item.price.id === priceId)
    )
      throw new Error("Subscription does not match this Pro account");
    const discounts = subscription.discounts ?? [];
    const earnedCoupons = new Set([
      Deno.env.get("STRIPE_CREDITS_COUPON_ID"),
      ...STORE_PRO_DISCOUNTS.map((percent) => Deno.env.get(`STRIPE_CREDITS_COUPON_${percent}_ID`)),
    ]);
    if (
      !discounts.some((discount) => typeof discount !== "string" && discount.coupon.id === couponId)
    ) {
      await stripe.subscriptions.update(
        subscription.id,
        {
          discounts: [
            ...discounts
              .filter(
                (discount) =>
                  typeof discount === "string" || !earnedCoupons.has(discount.coupon.id),
              )
              .map((discount) => ({
                discount: typeof discount === "string" ? discount : discount.id,
              })),
            { coupon: couponId },
          ],
          proration_behavior: "none",
        },
        { idempotencyKey: `earned:${percentage}:${user.id}:${subscription.id}` },
      );
    }
    return json({ eligible: true, applied: true });
  } catch (error) {
    return json(
      { error: error instanceof Error ? error.message : "Could not apply earned discount" },
      503,
    );
  }
});
