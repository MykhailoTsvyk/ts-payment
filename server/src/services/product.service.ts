import type { Models } from "../prisma/contract.d.js";
import { db } from "../prisma/db.js";

export type Product = Models.public_Product;

export async function getProducts(): Promise<Product[]> {
  return db.orm.public.Product.orderBy((p) => p.price.asc()).all();
}

export async function getProductById(id: string): Promise<Product | null> {
  return db.orm.public.Product.first({ id });
}
