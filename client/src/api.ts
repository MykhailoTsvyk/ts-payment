import type { Product, Subscription } from "./components/types";

export interface HealthResponse {
  status: "ok";
  uptime: number;
  timestamp: string;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, statusText: string) {
    super(`Request failed: ${status} ${statusText}`);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    throw new ApiError(res.status, res.statusText);
  }
  return res.json() as Promise<T>;
}

export const api = {
  health: () => request<HealthResponse>("/health"),
  products: (signal?: AbortSignal) => request<Product[]>("/products", {signal}),
  product: (id: string, signal?: AbortSignal) => request<Product>(`/products/${encodeURIComponent(id)}`, {signal}),
  subscriptions: (signal?: AbortSignal) => request<Subscription[]>("/subscriptions", {signal}),
  subscription: (id: string, signal?: AbortSignal) => request<Subscription>(`/subscriptions/${encodeURIComponent(id)}`, {signal}),
};
