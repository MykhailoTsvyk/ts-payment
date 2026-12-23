import { Router } from "express";

export interface HealthResponse {
  status: "ok";
  uptime: number;
  timestamp: string;
}

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  const body: HealthResponse = {
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };
  res.json(body);
});
