import { type User, type InsertUser, type CVData } from "@shared/schema";
import { randomUUID } from "crypto";

interface StoredCV {
  id: string;
  sessionId: string;
  data: CVData;
  createdAt: Date;
  updatedAt: Date;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getCV(sessionId: string): Promise<StoredCV | undefined>;
  saveCV(sessionId: string, data: CVData): Promise<StoredCV>;
  updateCV(sessionId: string, data: CVData): Promise<StoredCV | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cvs: Map<string, StoredCV>;

  constructor() {
    this.users = new Map();
    this.cvs = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCV(sessionId: string): Promise<StoredCV | undefined> {
    return this.cvs.get(sessionId);
  }

  async saveCV(sessionId: string, data: CVData): Promise<StoredCV> {
    const id = randomUUID();
    const now = new Date();
    const cv: StoredCV = {
      id,
      sessionId,
      data,
      createdAt: now,
      updatedAt: now,
    };
    this.cvs.set(sessionId, cv);
    return cv;
  }

  async updateCV(sessionId: string, data: CVData): Promise<StoredCV | undefined> {
    const existing = this.cvs.get(sessionId);
    if (!existing) {
      return this.saveCV(sessionId, data);
    }
    const updated: StoredCV = {
      ...existing,
      data,
      updatedAt: new Date(),
    };
    this.cvs.set(sessionId, updated);
    return updated;
  }
}

export const storage = new MemStorage();
