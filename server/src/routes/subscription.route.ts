import { Router } from "express";
import { getSubscription, listSubscriptions } from "../controllers/subscription.controller.js";

export const subscriptionRouter = Router();

subscriptionRouter.get("/", listSubscriptions);
subscriptionRouter.get("/:id", getSubscription);
