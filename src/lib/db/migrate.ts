import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { env } from "@/env.mjs";

// For migrations, we need a different connection instance
const migrationClient = postgres(env.DATABASE_URL, { max: 1 });

async function main() {
  try {
    const db = drizzle(migrationClient);
    
    console.log("Running migrations...");
    await migrate(db, { migrationsFolder: "drizzle" });
    console.log("Migrations completed successfully");
    
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

main(); 