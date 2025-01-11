import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Singleton para la conexión a la base de datos
let db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export const getDB = () => {
	if (!db) {
		const connectionString = process.env.DATABASE_URL;
		if (!connectionString) {
			throw new Error("DATABASE_URL is not defined");
		}

		// Configurar el cliente de postgres
		const client = postgres(connectionString, {
			prepare: false, // Necesario para el modo "Transaction" del pool
			max: 1, // Número máximo de conexiones
		});

		// Crear la instancia de drizzle
		db = drizzle(client, { schema });
	}

	return db;
};
