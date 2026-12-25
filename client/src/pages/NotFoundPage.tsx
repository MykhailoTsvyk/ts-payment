import { Link } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100 font-sans text-stone-800">
      <title>Page not found | TS Payment</title>
      <Header />
      <main className="mx-auto flex w-full max-w-5xl grow items-center justify-center px-5 py-16">
        <div className="relative isolate w-full max-w-md">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute -top-8 left-[5%] size-44 rounded-full bg-emerald-300/70 blur-xl" />
            <div className="absolute right-[5%] -bottom-8 size-44 rounded-full bg-amber-200/80 blur-xl" />
          </div>

          <div className="rounded-2xl border border-white/70 bg-white/40 p-8 text-center shadow-sm backdrop-blur-xl">
            <p className="text-sm font-medium text-stone-600">404</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page ran out of time</h1>
            <p className="mt-3 text-stone-600">
              The page does not exist or has been moved. The store is still open.
            </p>
            <Link
              to="/"
              viewTransition
              className="mt-6 inline-block rounded-lg bg-brand px-4 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-brand-dark"
            >
              Back to store
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
