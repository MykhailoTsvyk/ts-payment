import { useEffect, useState } from "react";
import { api } from "../api";
import SubscriptionCard from "./SubscriptionCard";
import SubscriptionCardSkeleton from "./SubscriptionCardSkeleton";
import type { BillingInterval, Subscription } from "./types";

const SKELETON_COUNT = 3;

type SubscriptionsState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; subscriptions: Subscription[] };

const intervals: { value: BillingInterval; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

export default function Subscriptions() {
  const [interval, setBillingInterval] = useState<BillingInterval>("monthly");
  const [subscriptionsState, setSubscriptionsState] = useState<SubscriptionsState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function loadSubscriptions() {
      try {
        const subscriptions = await api.subscriptions(controller.signal);
        setSubscriptionsState({ status: "success", subscriptions });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setSubscriptionsState({ status: "error" });
      }
    }

    void loadSubscriptions();

    return () => controller.abort();
  }, []);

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
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 motion-reduce:transition-none ${
            subscriptionsState.status === "success" ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute top-0 left-[25%] size-44 rounded-full bg-amber-200/80 blur-xl" />
          <div className="absolute right-[25%] bottom-0 size-44 rounded-full bg-emerald-300/70 blur-xl" />
        </div>
        {subscriptionsState.status === "loading" && (
          <div role="status">
            <span className="sr-only">Loading subscriptions...</span>
            <div
              aria-hidden="true"
              className="flex flex-col items-center gap-5 md:flex-row md:items-stretch md:justify-center"
            >
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <SubscriptionCardSkeleton key={index} />
              ))}
            </div>
          </div>
        )}
        {subscriptionsState.status === "error" && (
          <p role="alert" className="py-24 text-center text-stone-600">
            Could not load subscriptions. Please try again later.
          </p>
        )}
        {subscriptionsState.status === "success" && (
          <div className="flex flex-col items-center gap-5 md:flex-row md:items-stretch md:justify-center">
            {subscriptionsState.subscriptions.map((subscription) => (
              <SubscriptionCard key={subscription.id} subscription={subscription} interval={interval} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
