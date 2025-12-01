import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

// __dirname replacement for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ANALYTICS_PATH = path.resolve(__dirname, "analytics.json");

async function ensureAnalyticsFile() {
  try {
    await fs.access(ANALYTICS_PATH);
  } catch (e) {
    await fs.writeFile(ANALYTICS_PATH, JSON.stringify([]), "utf-8");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ensure analytics storage exists
  await ensureAnalyticsFile();

  // GET /api/analytics -> returns aggregated analytics array
  app.get("/api/analytics", async (_req: Request, res: Response) => {
    try {
      const raw = await fs.readFile(ANALYTICS_PATH, "utf-8");
      const data = JSON.parse(raw || "[]");
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Failed to read analytics" });
    }
  });

  // POST /api/analytics -> accept a workout event and append
  app.post("/api/analytics", async (req: Request, res: Response) => {
    try {
      const payload = req.body;
      if (!payload || !payload.date) {
        return res.status(400).json({ message: "Invalid payload" });
      }

      const raw = await fs.readFile(ANALYTICS_PATH, "utf-8");
      const items = JSON.parse(raw || "[]");
      items.push(payload);
      await fs.writeFile(ANALYTICS_PATH, JSON.stringify(items, null, 2), "utf-8");
      res.status(201).json(payload);
    } catch (err) {
      res.status(500).json({ message: "Failed to write analytics" });
    }
  });

  return httpServer;
}
