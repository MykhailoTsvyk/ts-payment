import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api, ApiError } from "../api";
import { formatDuration } from "../formatDuration";
import { formatPrice } from "../formatPrice";
import ItemDetailsSkeleton from "./ItemDetailsSkeleton";
import type { BillingInterval, ItemType, Product, Subscription } from "./types";

type Item =
  | { type: "product"; product: Product }
  | { type: "subscription"; subscription: Subscription };

type ItemState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "error" }
  | { status: "success"; item: Item };

interface ItemView {
  name: string;
  description: string;
  image?: string;
  facts: { label: string; value: string }[];
  price: string;
  period?: string;
  checkoutPath?: string;
}

interface ItemDetailsProps {
  type: ItemType;
  id: string;
  interval: BillingInterval;
}

async function loadItem(type: ItemType, id: string, signal: AbortSignal): Promise<Item> {
  if (type === "product") {
    return { type, product: await api.product(id, signal) };
  }
  return { type, subscription: await api.subscription(id, signal) };
}

// format a product or subscription to one single shape to avoid extra checks in tsx
function toView(item: Item, interval: BillingInterval): ItemView {
  if (item.type === "product") {
    const { id, name, description, image, minutes, price } = item.product;
    return {
      name,
      description,
      image,
      facts: [
        { label: "Extra time", value: formatDuration(minutes) },
        { label: "Delivery", value: "Instant" },
        { label: "Payment", value: "One time" },
      ],
      price: formatPrice(price),
      checkoutPath: `/checkout/${id}`,
    };
  }

  const { name, description, prices } = item.subscription;
  const isAnnual = interval === "annual";
  const monthlyCost = isAnnual ? prices.annual / 12 : prices.monthly;
  return {
    name,
    description,
    facts: [
      { label: "Billing", value: isAnnual ? "Every year" : "Every month" },
      { label: "Cost per month", value: `${isAnnual ? "About " : ""}${formatPrice(monthlyCost)}` },
      { label: "Payment", value: "Renews automatically" },
    ],
    price: formatPrice(prices[interval]),
    period: isAnnual ? "year" : "month",
  };
}

export default function ItemDetails({ type, id, interval }: ItemDetailsProps) {
  const [itemState, setItemState] = useState<ItemState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const item = await loadItem(type, id, controller.signal);
        setItemState({ status: "success", item });
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof ApiError && error.status === 404) {
          setItemState({ status: "not-found" });
          return;
        }
        console.error(error);
        setItemState({ status: "error" });
      }
    }

    void load();

    return () => controller.abort();
  }, [type, id]);

  if (itemState.status === "loading") {
    return (
      <div role="status">
        <span className="sr-only">Loading {type}...</span>
        <ItemDetailsSkeleton withImage={type === "product"} />
      </div>
    );
  }

  if (itemState.status === "not-found") {
    return (
      <p role="alert" className="py-32 text-center text-stone-600">
        We could not find this {type}.
      </p>
    );
  }

  if (itemState.status === "error") {
    return (
      <p role="alert" className="py-32 text-center text-stone-600">
        Could not load this {type}. Please try again later.
      </p>
    );
  }

  const view = toView(itemState.item, interval);

  return (
    <div className={`relative isolate ${view.image ? "" : "mx-auto max-w-xl"}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-6 left-[8%] size-56 rounded-full bg-emerald-300/70 blur-xl" />
        <div className="absolute right-[8%] -bottom-6 size-56 rounded-full bg-amber-200/80 blur-xl" />
      </div>

      <article
        className={`grid items-center gap-8 rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm backdrop-blur-xl md:gap-10 md:p-8 ${
          view.image ? "md:grid-cols-2" : ""
        }`}
      >
        {view.image && (
          <img src={view.image} alt="" width={800} height={440} className="h-auto w-full rounded-xl" />
        )}

        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{view.name}</h1>
          <p className="mt-3 text-stone-600">{view.description}</p>

          <dl className="mt-6 divide-y divide-stone-900/10 border-y border-stone-900/10 text-sm">
            {view.facts.map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3">
                <dt className="text-stone-600">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6">
            <span className="text-3xl font-semibold tracking-tight">{view.price}</span>
            {view.period && <span className="text-stone-600"> / {view.period}</span>}
          </p>
          {view.checkoutPath ? (
            <Link
              to={view.checkoutPath}
              className="mt-4 block rounded-lg bg-brand px-4 py-3 text-center font-medium text-stone-50 transition-colors hover:bg-brand-dark"
            >
              Proceed to checkout
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="mt-4 w-full rounded-lg bg-brand px-4 py-3 font-medium text-stone-50 opacity-50"
            >
              Subscriptions coming soon
            </button>
          )}
          <p className="mt-3 text-center text-sm text-stone-600">Demo store. No real money is charged.</p>
        </div>
      </article>
    </div>
  );
}
