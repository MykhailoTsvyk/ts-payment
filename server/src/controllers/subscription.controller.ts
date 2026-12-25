import type { Request, Response } from "express";
import { getSubscriptionById, getSubscriptions } from "../services/subscription.service.js";

export async function listSubscriptions(_req: Request, res: Response): Promise<void> {
  const subscriptions = await getSubscriptions();
  res.json(subscriptions);
}

export async function getSubscription(req: Request<{ id: string }>, res: Response): Promise<void> {
  const subscription = await getSubscriptionById(req.params.id);

  if (!subscription) {
    res.status(404).json({ error: "Subscription not found" });
    return;
  }

  res.json(subscription);
}
