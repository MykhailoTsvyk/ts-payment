import { Link, useParams, useSearchParams } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ItemDetails from "../components/ItemDetails";
import type { ItemType } from "../components/types";

interface ProductPageProps {
  type: ItemType;
}

export default function ProductPage({ type }: ProductPageProps) {
  const { id = "" } = useParams();
  const [searchParams] = useSearchParams();
  const interval = searchParams.get("interval") === "annual" ? "annual" : "monthly";

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 font-sans text-stone-800">
      <Header />
      <main className="mx-auto w-full max-w-5xl grow px-5 py-10 md:py-16">
        <Link
          to="/"
          viewTransition
          className="text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          ← Back to store
        </Link>

        <div className="mt-6">
          {/* the key resets the loaded data when the URL points to another item */}
          <ItemDetails key={`${type}/${id}`} type={type} id={id} interval={interval} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
