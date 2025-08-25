import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertVehicleDataSchema, insertChatMessageSchema, insertVoiceCommandSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Vehicle Data Routes
  app.get("/api/vehicle", async (req, res) => {
    try {
      const vehicleData = await storage.getVehicleData();
      res.json(vehicleData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch vehicle data" });
    }
  });

  app.patch("/api/vehicle", async (req, res) => {
    try {
      const data = insertVehicleDataSchema.parse(req.body);
      const updated = await storage.updateVehicleData(data);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ message: "Invalid vehicle data" });
    }
  });

  // Chat Routes
  app.get("/api/chat", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const messageData = insertChatMessageSchema.parse(req.body);
      const userMessage = await storage.addChatMessage(messageData);
      
      // Generate AI response using OpenAI
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an AI driving assistant for an OpenPilot system. Provide helpful, concise responses about driving, navigation, and vehicle systems. Keep responses brief and focused on driving assistance. Respond in JSON format with a 'response' field."
          },
          {
            role: "user",
            content: messageData.message
          }
        ],
        response_format: { type: "json_object" },
      });

      const aiResponseText = JSON.parse(completion.choices[0].message.content || '{"response": "I\'m here to help with your driving needs."}').response;
      
      const aiMessage = await storage.addChatMessage({
        message: aiResponseText,
        isUser: false,
      });

      res.json({ userMessage, aiMessage });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  // Voice Command Routes
  app.get("/api/voice-commands", async (req, res) => {
    try {
      const commands = await storage.getVoiceCommands();
      res.json(commands);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch voice commands" });
    }
  });

  app.post("/api/voice-command", async (req, res) => {
    try {
      const commandData = insertVoiceCommandSchema.parse(req.body);
      
      // Process voice command with OpenAI
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are processing voice commands for an OpenPilot driving system. Interpret the command and provide an appropriate response or action. Keep responses brief and actionable. Respond in JSON format with 'action' and 'response' fields."
          },
          {
            role: "user",
            content: commandData.command
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(completion.choices[0].message.content || '{"action": "none", "response": "Command received."}');
      
      const command = await storage.addVoiceCommand({
        command: commandData.command,
        response: result.response,
      });

      res.json({ command, action: result.action });
    } catch (error) {
      console.error("Voice command error:", error);
      res.status(500).json({ message: "Failed to process voice command" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
