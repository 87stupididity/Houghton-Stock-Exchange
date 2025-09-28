import { migrate } from "drizzle-orm/neon-serverless/migrator";
import { db } from "./db";
import { storage } from "./storage";

async function runMigrations() {
  console.log("Running database migrations...");
  
  try {
    await migrate(db, {
      migrationsFolder: "./migrations"
    });
    
    console.log("✅ Migrations completed successfully");
    
    // Seed initial data
    await seedData();
    
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

async function seedData() {
  console.log("Seeding initial data...");
  
  try {
    // Check if companies already exist
    const existingCompanies = await storage.getCompanies();
    if (existingCompanies.length > 0) {
      console.log("Data already seeded, skipping...");
      return;
    }
    
    // Create initial companies
    const companies = [
      {
        symbol: "TECH",
        name: "TechCorp Industries",
        description: "Leading technology solutions provider specializing in cloud computing and AI",
        sector: "Technology",
        sharesOutstanding: 1000000,
        currentPrice: "142.35",
        founderId: null, // System company
      },
      {
        symbol: "BLUE", 
        name: "Blue Ocean Ltd",
        description: "Financial services company offering innovative banking solutions",
        sector: "Finance",
        sharesOutstanding: 750000,
        currentPrice: "58.90",
        founderId: null,
      },
      {
        symbol: "GRNE",
        name: "Green Energy Co",
        description: "Renewable energy company focused on solar and wind power generation",
        sector: "Energy",
        sharesOutstanding: 500000,
        currentPrice: "93.77",
        founderId: null,
      },
      {
        symbol: "AERO",
        name: "Aerospace Dynamics",
        description: "Advanced aerospace engineering and satellite technology company",
        sector: "Aerospace",
        sharesOutstanding: 300000,
        currentPrice: "267.80",
        founderId: null,
      },
      {
        symbol: "HEAL",
        name: "HealthTech Solutions",
        description: "Digital health platform providing telemedicine and health analytics",
        sector: "Healthcare",
        sharesOutstanding: 600000,
        currentPrice: "125.45",
        founderId: null,
      },
      {
        symbol: "AUTO",
        name: "AutoDrive Systems",
        description: "Autonomous vehicle technology and electric car manufacturing",
        sector: "Automotive",
        sharesOutstanding: 400000,
        currentPrice: "198.60",
        founderId: null,
      }
    ];
    
    for (const companyData of companies) {
      const company = await storage.createCompany(companyData);
      console.log(`✅ Created company: ${company.symbol} - ${company.name}`);
    }
    
    console.log("✅ Initial data seeded successfully");
    
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  }
}

// Run migrations if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runMigrations().then(() => {
    console.log("Migration complete");
    process.exit(0);
  });
}

export { runMigrations, seedData };