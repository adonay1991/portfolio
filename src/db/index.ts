import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

let db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export const getDB = () => {
	if (!db) {
		const connectionString = process.env.DATABASE_URL;
		if (!connectionString) {
			throw new Error("DATABASE_URL is not defined");
		}

		const client = postgres(connectionString, {
			prepare: false, 
			max: 1, 
		});

		// Crear la instancia de drizzle
		db = drizzle(client, { schema });
	}

	return db;
};
