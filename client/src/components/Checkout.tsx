import { useEffect, useState } from "react";
import { api, ApiError } from "../api";
import { formatDuration } from "../formatDuration";
import { formatPrice } from "../formatPrice";
import CheckoutSkeleton from "./CheckoutSkeleton";
import type { Product } from "./types";

type CheckoutState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "error" }
  | { status: "success"; product: Product };

interface CheckoutProps {
  productId: string;
}

export default function Checkout({ productId }: CheckoutProps) {
  const [checkoutState, setCheckoutState] = useState<CheckoutState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const product = await api.product(productId, controller.signal);
        setCheckoutState({ status: "success", product });
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof ApiError && error.status === 404) {
          setCheckoutState({ status: "not-found" });
          return;
        }
        console.error(error);
        setCheckoutState({ status: "error" });
      }
    }

    void load();

    return () => controller.abort();
  }, [productId]);

  if (checkoutState.status === "loading") {
    return (
      <div role="status">
        <span className="sr-only">Loading checkout...</span>
        <CheckoutSkeleton />
      </div>
    );
  }

  if (checkoutState.status === "not-found") {
    return (
      <p role="alert" className="py-32 text-center text-stone-600">
        We could not find this product.
      </p>
    );
  }

  if (checkoutState.status === "error") {
    return (
      <p role="alert" className="py-32 text-center text-stone-600">
        Could not load the checkout. Please try again later.
      </p>
    );
  }

  const { product } = checkoutState;

  return (
    <div className="relative isolate">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-6 left-[8%] size-56 rounded-full bg-emerald-300/70 blur-xl" />
        <div className="absolute right-[8%] -bottom-6 size-56 rounded-full bg-amber-200/80 blur-xl" />
      </div>

      <div className="grid gap-8 rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm backdrop-blur-xl md:grid-cols-2 md:gap-10 md:p-8">
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="text-lg font-semibold">
            Order summary
          </h2>
          <img
            src={product.image}
            alt=""
            width={800}
            height={440}
            className="mt-4 h-auto w-full rounded-xl"
          />
          <div className="mt-4 flex justify-between gap-4">
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="mt-1 text-sm text-stone-600">{formatDuration(product.minutes)}</p>
            </div>
            <p className="font-medium">{formatPrice(product.price)}</p>
          </div>
          <div className="mt-4 flex justify-between border-t border-stone-900/10 pt-4 font-semibold">
            <p>Total</p>
            <p>{formatPrice(product.price)}</p>
          </div>
        </section>

        <form className="flex flex-col">
          <h2 className="text-lg font-semibold">Your details</h2>
          <label htmlFor="email" className="mt-4 text-sm font-medium">
            Email
          </label>

          {/* only for people without account (one time purchases) */}
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="mt-2 rounded-lg border border-stone-900/15 bg-white/70 px-3 py-2.5 placeholder:text-stone-500 focus:outline-2 focus:outline-brand"
          />

          <h2 className="mt-8 text-lg font-semibold">Payment</h2>
          <p className="mt-4 rounded-lg border border-dashed border-stone-900/25 px-4 py-10 text-center text-sm text-stone-600">
            Card payments are not available yet.
          </p>

          <button
            type="submit"
            disabled
            className="mt-8 rounded-lg bg-brand px-4 py-3 font-medium text-stone-50 transition-colors hover:bg-brand-dark disabled:pointer-events-none disabled:opacity-50"
          >
            Pay {formatPrice(product.price)}
          </button>
          <p className="mt-3 text-center text-sm text-stone-600">Demo store. No real money is charged.</p>
        </form>
      </div>
    </div>
  );
}
