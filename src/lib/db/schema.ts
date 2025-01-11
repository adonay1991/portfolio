import {
  pgTable,
  text,
  timestamp,
  uuid,
  jsonb,
} from "drizzle-orm/pg-core";

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type").notNull(),
  leadId: uuid("lead_id"),
  sessionId: uuid("session_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  page: text("page"),
  data: jsonb("data").$type<Record<string, any>>().default({}),
}); 