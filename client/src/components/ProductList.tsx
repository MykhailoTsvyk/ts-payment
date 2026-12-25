import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import type { Product } from "./types";
import { api } from "../api";

const SKELETON_COUNT = 6;

type productsState = | {status: "loading"}
  | {status: "error"}
  | {status: "success"; products: Product[]};


export default function ProductList() {
  const [productsState, setProducts] = useState<productsState>({status: "loading"})
  
  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const products = await api.products(controller.signal)
        setProducts({status: "success", products: products})
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setProducts({ status: "error" });
      }
      
    }

    void loadProducts();

    return () => controller.abort();
  }, [])

  return (
    <section id="products" className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="text-center text-3xl font-semibold tracking-tight">Buy yourself some time</h1>
      <p className="mt-3 text-center text-stone-600">Small amounts of extra time, delivered instantly.</p>
      <p className="mt-1 text-center text-sm text-stone-600">Demo store. No real money is charged.</p>
      <div className="relative isolate mt-8">
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 motion-reduce:transition-none ${
            productsState.status === "success" ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute top-8 left-[28%] size-44 rounded-full bg-emerald-300/70 blur-xl" />
          <div className="absolute right-[28%] bottom-8 size-44 rounded-full bg-amber-200/80 blur-xl" />
        </div>
        {productsState.status === "loading" && (
          <div role="status" className="relative">
            <ul aria-hidden="true" className="flex flex-wrap justify-center gap-5">
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <li key={index} className="w-full max-w-sm sm:w-60">
                  <ProductCardSkeleton />
                </li>
              ))}
            </ul>
          </div>
        )}
        {productsState.status === "error" && (
          <p role="alert" className="py-32 text-center text-stone-600">
            Could not load products. Please try again later.
          </p>
        )}
        {productsState.status === "success" && (
          <ul className="flex flex-wrap justify-center gap-5">
            {productsState.products.map((product) => (
              <li key={product.id} className="w-full max-w-sm sm:w-60">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
