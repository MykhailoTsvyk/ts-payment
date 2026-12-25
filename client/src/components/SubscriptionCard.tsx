import { Link } from "react-router";
import { formatPrice } from "../formatPrice";
import type { BillingInterval, Subscription } from "./types";

interface SubscriptionCardProps {
  subscription: Subscription;
  interval: BillingInterval;
}

export default function SubscriptionCard({ subscription, interval }: SubscriptionCardProps) {
  const price = subscription.prices[interval];

  return (
    <article className="flex w-full max-w-sm flex-col md:max-w-72 md:flex-1 rounded-2xl border border-white/70 bg-white/40 p-5 text-stone-800 shadow-sm backdrop-blur-xl transition-colors hover:bg-white/55">
      <h3 className="font-semibold">{subscription.name}</h3>
      <p className="mt-1 grow text-sm text-stone-600">{subscription.description}</p>
      <p className="mt-6">
        <span className="text-3xl font-semibold tracking-tight">{formatPrice(price)}</span>
        <span className="text-stone-600"> / {interval === "annual" ? "year" : "month"}</span>
      </p>
      <p className="mt-1 text-sm text-stone-600">
        {interval === "annual"
          ? `About ${formatPrice(price / 12)} a month`
          : "Billed every month"}
      </p>
      <Link
        to={`/subscriptions/${subscription.id}?interval=${interval}`}
        viewTransition
        aria-label={`Subscribe to ${subscription.name}`}
        className="mt-6 rounded-lg bg-brand px-4 py-2 text-center text-sm font-medium text-stone-50 transition-colors hover:bg-brand-dark"
      >
        Subscribe
      </Link>
    </article>
  );
}
