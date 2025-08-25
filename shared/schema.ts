import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const vehicleData = pgTable("vehicle_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  speed: integer("speed").notNull().default(0),
  speedLimit: integer("speed_limit").notNull().default(30),
  isEngaged: boolean("is_engaged").notNull().default(false),
  driverAttentive: boolean("driver_attentive").notNull().default(true),
  navigationDistance: text("navigation_distance"),
  eta: text("eta"),
  location: jsonb("location"),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  message: text("message").notNull(),
  isUser: boolean("is_user").notNull(),
  timestamp: timestamp("timestamp").default(sql`now()`),
});

export const voiceCommands = pgTable("voice_commands", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  command: text("command").notNull(),
  response: text("response"),
  timestamp: timestamp("timestamp").default(sql`now()`),
});

export const insertVehicleDataSchema = createInsertSchema(vehicleData).omit({
  id: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

export const insertVoiceCommandSchema = createInsertSchema(voiceCommands).omit({
  id: true,
  timestamp: true,
});

export type InsertVehicleData = z.infer<typeof insertVehicleDataSchema>;
export type VehicleData = typeof vehicleData.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertVoiceCommand = z.infer<typeof insertVoiceCommandSchema>;
export type VoiceCommand = typeof voiceCommands.$inferSelect;
