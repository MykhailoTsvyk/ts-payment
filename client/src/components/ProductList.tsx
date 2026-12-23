import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductList() {
  return (
    <section id="products" className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="text-center text-3xl font-semibold tracking-tight">Buy yourself some time</h1>
      <p className="mt-3 text-center text-stone-600">Small amounts of extra time, delivered instantly.</p>
      <p className="mt-1 text-center text-sm text-stone-600">Demo store. No real money is charged.</p>
      <div className="relative isolate mt-8">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute top-8 left-[28%] size-44 rounded-full bg-emerald-300/70 blur-xl" />
          <div className="absolute right-[28%] bottom-8 size-44 rounded-full bg-amber-200/80 blur-xl" />
        </div>
        <ul className="flex flex-wrap justify-center gap-5">
          {products.map((product) => (
            <li key={product.id} className="w-full max-w-sm sm:w-60">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
