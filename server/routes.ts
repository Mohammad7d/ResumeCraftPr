import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { cvDataSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get CV data for a session
  app.get("/api/cv/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const cv = await storage.getCV(sessionId);
      
      if (!cv) {
        return res.status(404).json({ message: "CV not found" });
      }
      
      return res.json(cv);
    } catch (error) {
      console.error("Error fetching CV:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  // Save or update CV data
  app.post("/api/cv/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      // Validate the CV data
      const validationResult = cvDataSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid CV data", 
          errors: validationResult.error.errors 
        });
      }
      
      const cvData = validationResult.data;
      const cv = await storage.updateCV(sessionId, cvData);
      
      return res.json(cv);
    } catch (error) {
      console.error("Error saving CV:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  return httpServer;
}
