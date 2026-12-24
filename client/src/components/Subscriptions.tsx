import { useState } from "react";
import SubscriptionCard from "./SubscriptionCard";
import type { BillingInterval, Subscription } from "./types";

// Annual prices are 10 times the monthly price, so 2 months are free
const subscriptions: Subscription[] = [
  {
    id: "snooze",
    name: "Snooze",
    description: "5 extra minutes every morning",
    prices: { monthly: 500, annual: 5000 },
  },
  {
    id: "long-lunch",
    name: "Long Lunch",
    description: "One extra hour every week",
    prices: { monthly: 1200, annual: 12000 },
  },
  {
    id: "spare-sunday",
    name: "Spare Sunday",
    description: "One extra Sunday every month",
    prices: { monthly: 2900, annual: 29000 },
  },
];

const intervals: { value: BillingInterval; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

export default function Subscriptions() {
  const [interval, setBillingInterval] = useState<BillingInterval>("monthly");

  return (
    <section id="subscriptions" className="mx-auto max-w-5xl px-5 py-16">
      <h2 className="text-center text-2xl font-semibold tracking-tight">Never run out of time</h2>
      <p className="mt-3 text-center text-stone-600">Subscribe and get more of it automatically.</p>

      <div className="mt-6 flex flex-col items-center gap-3">
        <fieldset className="flex rounded-xl border border-white/70 bg-white/50 p-1 shadow-sm">
          <legend className="sr-only">Billing period</legend>
          {intervals.map(({ value, label }) => (
            <label
              key={value}
              className="relative cursor-pointer select-none rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors has-checked:bg-brand has-checked:text-stone-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
            >
              <input
                type="radio"
                name="billing-interval"
                value={value}
                checked={interval === value}
                onChange={() => setBillingInterval(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-stone-600">Get 2 months free with annual billing</p>
      </div>

      <div className="relative isolate mt-8">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-[25%] size-44 rounded-full bg-amber-200/80 blur-xl" />
          <div className="absolute right-[25%] bottom-0 size-44 rounded-full bg-emerald-300/70 blur-xl" />
        </div>
        <div className="flex flex-col items-center gap-5 md:flex-row md:items-stretch md:justify-center">
          {subscriptions.map((subscription) => (
            <SubscriptionCard key={subscription.id} subscription={subscription} interval={interval} />
          ))}
        </div>
      </div>
    </section>
  );
}
