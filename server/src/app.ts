import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { config } from "./config.js";
import { healthRouter } from "./routes/health.js";
import { productRouter } from "./routes/product.route.js";
import { subscriptionRouter } from "./routes/subscription.route.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.clientOrigin }));
  app.use(express.json());

  app.use("/api/health", healthRouter);
  app.use("/api/products", productRouter);
  app.use("/api/subscriptions", subscriptionRouter);

  // 404 for unknown API routes
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Not found" });
  });

  // Central error handler (Express 5 forwards async errors here automatically)
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
