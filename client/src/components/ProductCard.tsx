import { Link } from "react-router";
import { formatPrice } from "../formatPrice";
import type { Product } from "./types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/70 bg-white/40 p-4 text-stone-800 shadow-sm backdrop-blur-xl transition-colors hover:bg-white/55">
      <img
        src={product.image}
        alt=""
        width={800}
        height={440}
        className="mb-3 h-auto w-full rounded-xl"
      />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="mt-1 grow text-sm text-stone-600">{product.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold">{formatPrice(product.price)}</span>
        <Link
          to={`/products/${product.id}`}
          viewTransition
          aria-label={`Buy ${product.name}`}
          className="rounded-lg bg-brand px-3 py-1.5 text-sm font-medium text-stone-50 transition-colors hover:bg-brand-dark"
        >
          Buy
        </Link>
      </div>
    </article>
  );
}
