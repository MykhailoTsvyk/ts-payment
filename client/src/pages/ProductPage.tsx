import { Link } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";

// TODO: replace the fixed text with the product from the URL
export default function ProductPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100 font-sans text-stone-800">
      <Header />
      <main className="mx-auto w-full max-w-5xl grow px-5 py-10 md:py-16">
        <Link
          to="/"
          viewTransition
          className="text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          ← All products
        </Link>

        <div className="relative isolate mt-6">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute -top-6 left-[8%] size-56 rounded-full bg-emerald-300/70 blur-xl" />
            <div className="absolute right-[8%] -bottom-6 size-56 rounded-full bg-amber-200/80 blur-xl" />
          </div>

          <article className="grid items-center gap-8 rounded-2xl border border-white/70 bg-white/40 p-5 shadow-sm backdrop-blur-xl md:grid-cols-2 md:gap-10 md:p-8">
            <img
              src="/products/sleep-5.png"
              alt=""
              width={800}
              height={440}
              className="h-auto w-full rounded-xl"
            />

            <div>
              <h1 className="text-3xl font-semibold tracking-tight">5 more minutes of sleep</h1>
              <p className="mt-3 text-stone-600">
                Starts when your alarm rings. The world waits, your blanket stays warm, and nobody
                asks where you are.
              </p>

              <dl className="mt-6 divide-y divide-stone-900/10 border-y border-stone-900/10 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">Extra time</dt>
                  <dd className="font-medium">5 minutes</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">Delivery</dt>
                  <dd className="font-medium">Instant</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-600">Payment</dt>
                  <dd className="font-medium">One time</dd>
                </div>
              </dl>

              <p className="mt-6 text-3xl font-semibold tracking-tight">$3.00</p>
              <button
                type="button"
                className="mt-4 w-full cursor-pointer rounded-lg bg-brand px-4 py-3 font-medium text-stone-50 transition-colors hover:bg-brand-dark"
              >
                Proceed to checkout
              </button>
              <p className="mt-3 text-center text-sm text-stone-600">
                Demo store. No real money is charged.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
