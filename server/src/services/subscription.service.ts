import type { Scalars } from "@prisma/orm-postgres/components/runtime";
import type { Models } from "../prisma/contract.d.js";
import { db } from "../prisma/db.js";

export interface Subscription {
  id: string;
  name: string;
  description: string;
  prices: { monthly: number; annual: number }; // in cents
}

function toSubscription(row: Scalars<Models.public_Subscription>): Subscription {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    prices: { monthly: row.monthlyPrice, annual: row.annualPrice },
  };
}

export async function getSubscriptions(): Promise<Subscription[]> {
  const rows = await db.orm.public.Subscription.orderBy((s) => s.monthlyPrice.asc()).all();
  return rows.map(toSubscription);
}

export async function getSubscriptionById(id: string): Promise<Subscription | null> {
  const row = await db.orm.public.Subscription.first({ id });
  return row && toSubscription(row);
}
