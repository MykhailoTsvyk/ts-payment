import { Link, useParams } from "react-router";
import Checkout from "../components/Checkout";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function CheckoutPage() {
  const { productId = "" } = useParams();

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 font-sans text-stone-800">
      <title>Checkout | TS Payment</title>
      <Header />
      <main className="mx-auto w-full max-w-5xl grow px-5 py-10 md:py-16">
        <Link
          to={`/products/${encodeURIComponent(productId)}`}
          className="text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          ← Back to product
        </Link>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Checkout</h1>

        <div className="mt-6">
          <Checkout productId={productId} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
