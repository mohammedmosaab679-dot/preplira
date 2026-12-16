import { useEffect, useState } from "react";
import { PartyPopper, Snowflake } from "lucide-react";
import { NEW_YEAR_DISCOUNT, newYearActive, newYearDaysLeft, newYearPrice } from "@/lib/new-year";
import {
  PRO_PLANS,
  WINTER_DISCOUNT,
  planSavings,
  winterActive,
  winterDaysLeft,
  winterPrice,
  type ProPlanId,
} from "@/lib/winter-update";

const usd = (n: number) => `$${n.toFixed(2)}`;

/** Pro plan picker: monthly, 3, 6 or 12 months, with the Winter or New Year discount while one runs. */
export function ProPlans({ plan, onPlan }: { plan: ProPlanId; onPlan: (plan: ProPlanId) => void }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const winter = now !== null && winterActive(now);
  const newYear = now !== null && newYearActive(now);
  const sale = winter || newYear;
  const salePrice = (price: number) =>
    newYear ? newYearPrice(price) : winter ? winterPrice(price) : price;
  return (
    <div className="mt-3">
      {winter && (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-tomato/10 px-3 py-1 text-xs font-bold text-tomato">
          <Snowflake size={13} aria-hidden="true" />
          Winter update: {WINTER_DISCOUNT}% off every plan · {winterDaysLeft(now)} days left
        </p>
      )}
      {newYear && (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-tomato/10 px-3 py-1 text-xs font-bold text-tomato">
          <PartyPopper size={13} aria-hidden="true" />
          New Year update: {NEW_YEAR_DISCOUNT}% off every plan · {newYearDaysLeft(now)} days left
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Pro plan">
        {PRO_PLANS.map((option) => {
          const price = salePrice(option.price);
          const save = planSavings(option, price);
          const picked = plan === option.id;
          return (
            <button
              key={option.id}
              role="radio"
              aria-checked={picked}
              onClick={() => onPlan(option.id)}
              className={`rounded-2xl border p-4 text-left transition-colors ${picked ? "border-tomato bg-tomato/10" : "border-line bg-card hover:border-ink"}`}
            >
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {option.label}
              </span>
              <span className="mt-1 block font-display text-3xl font-bold">
                {usd(price)}
                {sale && (
                  <s className="ml-2 align-middle text-sm font-normal text-muted-foreground">
                    {usd(option.price)}
                  </s>
                )}
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {option.months === 1
                  ? "per month"
                  : `${usd(price / option.months)} a month, billed once`}
                {save > 0 && <strong className="ml-1 text-tomato">· save {save}%</strong>}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Prices in USD.{" "}
        {winter && "The winter price applies to the first payment of a plan bought by 26 December."}
        {newYear &&
          "The New Year price applies to the first payment of a plan bought by 1 January."}
      </p>
    </div>
  );
}
