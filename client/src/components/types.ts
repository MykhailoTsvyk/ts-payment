export interface Product {
    id: string;
    name: string;
    description: string;
    price: number; // in cents
    minutes: number // number of minutes to buy
    image: string;
}

export type BillingInterval = "monthly" | "annual";

export interface Subscription {
  id: string;
  name: string;
  description: string;
  prices: Record<BillingInterval, number>; // in cents
}

export type ItemType = "product" | "subscription";
