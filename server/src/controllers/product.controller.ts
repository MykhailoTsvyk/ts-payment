import type { Request, Response } from "express";
import { getProductById, getProducts } from "../services/product.service.js";

export async function listProducts(_req: Request, res: Response): Promise<void> {
  const products = await getProducts();
  res.json(products);
}

export async function getProduct(req: Request<{ id: string }>, res: Response): Promise<void> {
  const product = await getProductById(req.params.id);

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(product);
}
