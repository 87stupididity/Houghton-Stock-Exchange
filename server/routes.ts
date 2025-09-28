import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isApiAuthenticated } from "./replitAuth";
import { insertOrderSchema, insertCompanySchema } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Market data routes
  app.get('/api/market/stats', async (req, res) => {
    try {
      const stats = await storage.getMarketStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching market stats:", error);
      res.status(500).json({ message: "Failed to fetch market stats" });
    }
  });

  app.get('/api/companies', async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch (error) {
      console.error("Error fetching companies:", error);
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  });

  app.get('/api/companies/:symbol', async (req, res) => {
    try {
      const company = await storage.getCompanyBySymbol(req.params.symbol);
      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }
      res.json(company);
    } catch (error) {
      console.error("Error fetching company:", error);
      res.status(500).json({ message: "Failed to fetch company" });
    }
  });

  // Protected user routes
  app.get('/api/portfolio', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const holdings = await storage.getHoldings(userId);
      const user = await storage.getUser(userId);
      
      // Calculate portfolio stats
      let totalValue = parseFloat(user?.cashBalance || "0");
      let totalInvested = 0;
      let currentValue = 0;
      
      const holdingsWithCompanies = await Promise.all(
        holdings.map(async (holding) => {
          const company = await storage.getCompany(holding.companyId);
          if (company) {
            const marketValue = holding.quantity * parseFloat(company.currentPrice);
            const investedValue = holding.quantity * parseFloat(holding.averagePrice);
            
            totalValue += marketValue;
            totalInvested += investedValue;
            currentValue += marketValue;
            
            return {
              ...holding,
              company,
              marketValue,
              gainLoss: marketValue - investedValue,
              gainLossPercent: ((marketValue - investedValue) / investedValue) * 100,
            };
          }
          return null;
        })
      ).then(results => results.filter(Boolean));
      
      const totalGainLoss = currentValue - totalInvested;
      const totalGainLossPercent = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;
      
      res.json({
        cashBalance: parseFloat(user?.cashBalance || "0"),
        totalValue,
        totalInvested,
        totalGainLoss,
        totalGainLossPercent,
        holdings: holdingsWithCompanies,
      });
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      res.status(500).json({ message: "Failed to fetch portfolio" });
    }
  });

  app.get('/api/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getOrdersByUser(userId);
      
      const ordersWithCompanies = await Promise.all(
        orders.map(async (order) => {
          const company = await storage.getCompany(order.companyId);
          return { ...order, company };
        })
      );
      
      res.json(ordersWithCompanies);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.get('/api/transactions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const transactions = await storage.getTransactionsByUser(userId);
      
      const transactionsWithCompanies = await Promise.all(
        transactions.map(async (transaction) => {
          const company = await storage.getCompany(transaction.companyId);
          return { ...transaction, company };
        })
      );
      
      res.json(transactionsWithCompanies);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  // Trading routes
  app.post('/api/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orderData = insertOrderSchema.parse({
        ...req.body,
        userId,
      });

      // Validate company exists
      const company = await storage.getCompany(orderData.companyId);
      if (!company) {
        return res.status(400).json({ message: "Company not found" });
      }

      // Validate user has sufficient funds/shares
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      if (orderData.side === "buy") {
        const estimatedCost = orderData.quantity * (orderData.price ? parseFloat(orderData.price) : parseFloat(company.currentPrice));
        if (estimatedCost > parseFloat(user.cashBalance || "0")) {
          return res.status(400).json({ message: "Insufficient funds" });
        }
      } else {
        const holding = await storage.getHolding(userId, orderData.companyId);
        if (!holding || holding.quantity < orderData.quantity) {
          return res.status(400).json({ message: "Insufficient shares" });
        }
      }

      const order = await storage.createOrder(orderData);
      
      // Try to match the order immediately
      await processOrder(order.id);
      
      res.json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  // Company creation
  app.post('/api/companies', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const companyData = insertCompanySchema.parse({
        ...req.body,
        founderId: userId,
      });

      // Check if symbol already exists
      const existingCompany = await storage.getCompanyBySymbol(companyData.symbol);
      if (existingCompany) {
        return res.status(400).json({ message: "Symbol already exists" });
      }

      const company = await storage.createCompany(companyData);
      
      // Create initial holding for the founder
      await storage.upsertHolding({
        userId,
        companyId: company.id,
        quantity: company.sharesOutstanding,
        averagePrice: company.currentPrice,
      });
      
      res.json(company);
    } catch (error) {
      console.error("Error creating company:", error);
      res.status(500).json({ message: "Failed to create company" });
    }
  });

  // API Key management
  app.post('/api/api-keys', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { name } = req.body;
      
      if (!name) {
        return res.status(400).json({ message: "Name is required" });
      }
      
      const result = await storage.createApiKey(userId, name);
      res.json(result);
    } catch (error) {
      console.error("Error creating API key:", error);
      res.status(500).json({ message: "Failed to create API key" });
    }
  });

  // External API routes (using API key authentication)
  app.get('/api/external/market', isApiAuthenticated, async (req, res) => {
    try {
      const stats = await storage.getMarketStats();
      const companies = await storage.getCompanies();
      res.json({ stats, companies });
    } catch (error) {
      console.error("Error fetching external market data:", error);
      res.status(500).json({ message: "Failed to fetch market data" });
    }
  });

  app.get('/api/external/portfolio', isApiAuthenticated, async (req: any, res) => {
    try {
      const userId = req.apiUser.id;
      const holdings = await storage.getHoldings(userId);
      const user = await storage.getUser(userId);
      
      res.json({
        cashBalance: parseFloat(user?.cashBalance || "0"),
        holdings: await Promise.all(
          holdings.map(async (holding) => {
            const company = await storage.getCompany(holding.companyId);
            return { ...holding, company };
          })
        ),
      });
    } catch (error) {
      console.error("Error fetching external portfolio:", error);
      res.status(500).json({ message: "Failed to fetch portfolio" });
    }
  });

  app.post('/api/external/orders', isApiAuthenticated, async (req: any, res) => {
    try {
      const userId = req.apiUser.id;
      const orderData = insertOrderSchema.parse({
        ...req.body,
        userId,
      });

      const order = await storage.createOrder(orderData);
      await processOrder(order.id);
      
      res.json(order);
    } catch (error) {
      console.error("Error creating external order:", error);
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Order matching engine
async function processOrder(orderId: string) {
  try {
    const order = await storage.getPendingOrders().then(orders => 
      orders.find(o => o.id === orderId)
    );
    
    if (!order || order.status !== "pending") {
      return;
    }

    // Simple matching: find opposite side orders
    const oppositeOrders = await storage.getPendingOrders().then(orders =>
      orders.filter(o => 
        o.id !== orderId &&
        o.companyId === order.companyId &&
        o.side !== order.side &&
        (order.orderType === "market" || o.orderType === "market" || 
         (order.side === "buy" && parseFloat(o.price || "0") <= parseFloat(order.price || "0")) ||
         (order.side === "sell" && parseFloat(o.price || "0") >= parseFloat(order.price || "0")))
      ).sort((a, b) => 
        order.side === "buy" 
          ? parseFloat(a.price || "0") - parseFloat(b.price || "0") // Buy: lowest price first
          : parseFloat(b.price || "0") - parseFloat(a.price || "0") // Sell: highest price first
      )
    );

    let remainingQuantity = order.quantity;
    
    for (const matchOrder of oppositeOrders) {
      if (remainingQuantity <= 0) break;
      
      const matchQuantity = Math.min(remainingQuantity, matchOrder.quantity);
      const tradePrice = matchOrder.orderType === "market" 
        ? parseFloat(order.price || "0") 
        : parseFloat(matchOrder.price || "0");
      
      // Create transaction
      await storage.createTransaction({
        buyOrderId: order.side === "buy" ? order.id : matchOrder.id,
        sellOrderId: order.side === "sell" ? order.id : matchOrder.id,
        companyId: order.companyId,
        quantity: matchQuantity,
        price: tradePrice.toString(),
        buyerId: order.side === "buy" ? order.userId : matchOrder.userId,
        sellerId: order.side === "sell" ? order.userId : matchOrder.userId,
      });
      
      // Update company price to last trade price
      await storage.updateCompanyPrice(order.companyId, tradePrice);
      
      // Update user balances and holdings
      const buyer = await storage.getUser(order.side === "buy" ? order.userId : matchOrder.userId);
      const seller = await storage.getUser(order.side === "sell" ? order.userId : matchOrder.userId);
      
      if (buyer && seller) {
        const totalCost = matchQuantity * tradePrice;
        
        // Update buyer's cash and holdings
        await storage.upsertUser({
          ...buyer,
          cashBalance: (parseFloat(buyer.cashBalance || "0") - totalCost).toString(),
        });
        
        const buyerHolding = await storage.getHolding(buyer.id, order.companyId);
        if (buyerHolding) {
          const newQuantity = buyerHolding.quantity + matchQuantity;
          const newAvgPrice = ((buyerHolding.quantity * parseFloat(buyerHolding.averagePrice)) + (matchQuantity * tradePrice)) / newQuantity;
          await storage.upsertHolding({
            userId: buyer.id,
            companyId: order.companyId,
            quantity: newQuantity,
            averagePrice: newAvgPrice.toString(),
          });
        } else {
          await storage.upsertHolding({
            userId: buyer.id,
            companyId: order.companyId,
            quantity: matchQuantity,
            averagePrice: tradePrice.toString(),
          });
        }
        
        // Update seller's cash and holdings
        await storage.upsertUser({
          ...seller,
          cashBalance: (parseFloat(seller.cashBalance || "0") + totalCost).toString(),
        });
        
        const sellerHolding = await storage.getHolding(seller.id, order.companyId);
        if (sellerHolding) {
          await storage.upsertHolding({
            userId: seller.id,
            companyId: order.companyId,
            quantity: sellerHolding.quantity - matchQuantity,
            averagePrice: sellerHolding.averagePrice,
          });
        }
      }
      
      // Update order statuses
      remainingQuantity -= matchQuantity;
      
      if (matchOrder.quantity === matchQuantity) {
        await storage.updateOrderStatus(matchOrder.id, "filled", matchOrder.quantity);
      } else {
        await storage.updateOrderStatus(matchOrder.id, "pending", matchQuantity);
      }
    }
    
    // Update the original order status
    if (remainingQuantity === 0) {
      await storage.updateOrderStatus(order.id, "filled", order.quantity);
    } else if (remainingQuantity < order.quantity) {
      await storage.updateOrderStatus(order.id, "pending", order.quantity - remainingQuantity);
    }
    
  } catch (error) {
    console.error("Error processing order:", error);
  }
}