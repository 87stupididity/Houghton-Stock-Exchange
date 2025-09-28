import {
  users,
  companies,
  orders,
  holdings,
  transactions,
  apiKeys,
  type User,
  type UpsertUser,
  type Company,
  type InsertCompany,
  type Order,
  type InsertOrder,
  type Holding,
  type InsertHolding,
  type Transaction,
  type ApiKey,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";
import { randomUUID } from "crypto";
import * as crypto from "crypto";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Company operations
  getCompanies(): Promise<Company[]>;
  getCompany(id: string): Promise<Company | undefined>;
  getCompanyBySymbol(symbol: string): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompanyPrice(id: string, price: number): Promise<void>;
  
  // Order operations
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  getPendingOrders(): Promise<Order[]>;
  updateOrderStatus(id: string, status: "pending" | "filled" | "cancelled", filledQuantity?: number): Promise<void>;
  
  // Portfolio operations
  getHoldings(userId: string): Promise<Holding[]>;
  getHolding(userId: string, companyId: string): Promise<Holding | undefined>;
  upsertHolding(holding: InsertHolding): Promise<Holding>;
  
  // Transaction operations
  createTransaction(transaction: Omit<Transaction, "id" | "createdAt">): Promise<Transaction>;
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  
  // API Key operations
  createApiKey(userId: string, name: string): Promise<{ apiKey: ApiKey; plainKey: string }>;
  validateApiKey(keyHash: string): Promise<User | undefined>;
  
  // Market data
  getMarketStats(): Promise<{
    totalCompanies: number;
    totalVolume: number;
    marketCap: number;
    avgChange: number;
    activeTraders: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }
  
  // Company operations
  async getCompanies(): Promise<Company[]> {
    return await db.select().from(companies).where(eq(companies.isActive, true));
  }
  
  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company;
  }
  
  async getCompanyBySymbol(symbol: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.symbol, symbol));
    return company;
  }
  
  async createCompany(companyData: InsertCompany): Promise<Company> {
    const [company] = await db.insert(companies).values(companyData).returning();
    return company;
  }
  
  async updateCompanyPrice(id: string, price: number): Promise<void> {
    await db
      .update(companies)
      .set({ currentPrice: price.toString(), updatedAt: new Date() })
      .where(eq(companies.id, id));
  }
  
  // Order operations
  async createOrder(orderData: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(orderData).returning();
    return order;
  }
  
  async getOrdersByUser(userId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt));
  }
  
  async getPendingOrders(): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.status, "pending"))
      .orderBy(orders.createdAt);
  }
  
  async updateOrderStatus(id: string, status: "pending" | "filled" | "cancelled", filledQuantity?: number): Promise<void> {
    const updateData: any = { status, updatedAt: new Date() };
    if (filledQuantity !== undefined) {
      updateData.filledQuantity = filledQuantity;
    }
    await db.update(orders).set(updateData).where(eq(orders.id, id));
  }
  
  // Portfolio operations
  async getHoldings(userId: string): Promise<Holding[]> {
    return await db.select().from(holdings).where(eq(holdings.userId, userId));
  }
  
  async getHolding(userId: string, companyId: string): Promise<Holding | undefined> {
    const [holding] = await db
      .select()
      .from(holdings)
      .where(and(eq(holdings.userId, userId), eq(holdings.companyId, companyId)));
    return holding;
  }
  
  async upsertHolding(holdingData: InsertHolding): Promise<Holding> {
    const [holding] = await db
      .insert(holdings)
      .values(holdingData)
      .onConflictDoUpdate({
        target: [holdings.userId, holdings.companyId],
        set: {
          quantity: holdingData.quantity,
          averagePrice: holdingData.averagePrice,
          updatedAt: new Date(),
        },
      })
      .returning();
    return holding;
  }
  
  // Transaction operations
  async createTransaction(transactionData: Omit<Transaction, "id" | "createdAt">): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(transactionData).returning();
    return transaction;
  }
  
  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(sql`${transactions.buyerId} = ${userId} OR ${transactions.sellerId} = ${userId}`)
      .orderBy(desc(transactions.createdAt));
  }
  
  // API Key operations
  async createApiKey(userId: string, name: string): Promise<{ apiKey: ApiKey; plainKey: string }> {
    const plainKey = `hse_${randomUUID().replace(/-/g, '')}`;
    const keyHash = crypto.createHash('sha256').update(plainKey).digest('hex');
    
    const [apiKey] = await db
      .insert(apiKeys)
      .values({
        userId,
        name,
        keyHash,
      })
      .returning();
    
    return { apiKey, plainKey };
  }
  
  async validateApiKey(keyHash: string): Promise<User | undefined> {
    const hashedKey = crypto.createHash('sha256').update(keyHash).digest('hex');
    
    const [result] = await db
      .select({
        user: users,
      })
      .from(apiKeys)
      .innerJoin(users, eq(apiKeys.userId, users.id))
      .where(and(eq(apiKeys.keyHash, hashedKey), eq(apiKeys.isActive, true)));
    
    if (result) {
      // Update last used timestamp
      await db
        .update(apiKeys)
        .set({ lastUsed: new Date() })
        .where(eq(apiKeys.keyHash, hashedKey));
      
      return result.user;
    }
    
    return undefined;
  }
  
  // Market data
  async getMarketStats(): Promise<{
    totalCompanies: number;
    totalVolume: number;
    marketCap: number;
    avgChange: number;
    activeTraders: number;
  }> {
    // Get basic stats
    const [companyCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(companies)
      .where(eq(companies.isActive, true));
    
    const [volumeStats] = await db
      .select({ 
        totalVolume: sql<number>`sum(${transactions.quantity})`,
        marketCap: sql<number>`sum(cast(${companies.currentPrice} as decimal) * ${companies.sharesOutstanding})`
      })
      .from(transactions)
      .innerJoin(companies, eq(transactions.companyId, companies.id))
      .where(sql`${transactions.createdAt} >= current_date`);
    
    const [traderCount] = await db
      .select({ count: sql<number>`count(distinct ${orders.userId})` })
      .from(orders)
      .where(sql`${orders.createdAt} >= current_date`);
    
    return {
      totalCompanies: companyCount?.count || 0,
      totalVolume: volumeStats?.totalVolume || 0,
      marketCap: volumeStats?.marketCap || 0,
      avgChange: 1.23, // TODO: Calculate actual average change
      activeTraders: traderCount?.count || 0,
    };
  }
}

export const storage = new DatabaseStorage();