import { type VehicleData, type InsertVehicleData, type ChatMessage, type InsertChatMessage, type VoiceCommand, type InsertVoiceCommand } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Vehicle Data
  getVehicleData(): Promise<VehicleData | undefined>;
  updateVehicleData(data: InsertVehicleData): Promise<VehicleData>;
  
  // Chat Messages
  getChatMessages(): Promise<ChatMessage[]>;
  addChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Voice Commands
  getVoiceCommands(): Promise<VoiceCommand[]>;
  addVoiceCommand(command: InsertVoiceCommand): Promise<VoiceCommand>;
}

export class MemStorage implements IStorage {
  private vehicleData: VehicleData | undefined;
  private chatMessages: Map<string, ChatMessage>;
  private voiceCommands: Map<string, VoiceCommand>;

  constructor() {
    this.chatMessages = new Map();
    this.voiceCommands = new Map();
    
    // Initialize with default vehicle data
    this.vehicleData = {
      id: randomUUID(),
      speed: 27,
      speedLimit: 30,
      isEngaged: true,
      driverAttentive: true,
      navigationDistance: "0.8 mi",
      eta: "11:25 AM",
      location: { lat: 37.7749, lng: -122.4194 },
      updatedAt: new Date(),
    };

    // Add initial chat message
    this.addChatMessage({
      message: "Hello! I'm your AI driving assistant. How can I help you today?",
      isUser: false,
    });
  }

  async getVehicleData(): Promise<VehicleData | undefined> {
    return this.vehicleData;
  }

  async updateVehicleData(data: InsertVehicleData): Promise<VehicleData> {
    this.vehicleData = {
      ...this.vehicleData!,
      ...data,
      updatedAt: new Date(),
    };
    return this.vehicleData;
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).sort(
      (a, b) => a.timestamp!.getTime() - b.timestamp!.getTime()
    );
  }

  async addChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getVoiceCommands(): Promise<VoiceCommand[]> {
    return Array.from(this.voiceCommands.values()).sort(
      (a, b) => b.timestamp!.getTime() - a.timestamp!.getTime()
    );
  }

  async addVoiceCommand(insertCommand: InsertVoiceCommand): Promise<VoiceCommand> {
    const id = randomUUID();
    const command: VoiceCommand = {
      ...insertCommand,
      id,
      timestamp: new Date(),
    };
    this.voiceCommands.set(id, command);
    return command;
  }
}

export const storage = new MemStorage();
