import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/env.mjs";

// Crear una única conexión para el cliente SQL
const client = postgres(env.DATABASE_URL);

// Crear una instancia de Drizzle
export const db = drizzle(client);

// Función para obtener la instancia de la base de datos
export function getDB() {
  return db;
} 