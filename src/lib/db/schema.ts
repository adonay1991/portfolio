import {
  pgTable,
  text,
  timestamp,
  uuid,
  jsonb,
} from "drizzle-orm/pg-core";

interface EventData {
  x?: number;
  y?: number;
  type?: string;
  viewportWidth?: number;
  viewportHeight?: number;
  elementSelector?: string;
  elementText?: string;
}

interface FormData {
  email?: string;
  name?: string;
  message?: string;
  [key: string]: unknown;
}

interface InteractionData {
  type: string;
  target?: string;
  value?: string;
  metadata?: Record<string, string>;
}

export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").unique(),
  name: text("name"),
  company: text("company"),
  role: text("role"),
  source: text("source"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type").notNull(),
  leadId: uuid("lead_id").references(() => leads.id),
  sessionId: uuid("session_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  page: text("page"),
  data: jsonb("data").$type<EventData>().default({ type: "" }),
});

export const blogReads = pgTable("blog_reads", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id),
  postSlug: text("post_slug").notNull(),
  readTime: timestamp("read_time").notNull(),
  completionRate: text("completion_rate").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const formProgress = pgTable("form_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id),
  formId: text("form_id").notNull(),
  currentStep: text("current_step").notNull(),
  data: jsonb("data").$type<FormData>().default({ email: "", name: "", message: "" }),
  completed: text("completed").default("false").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const formSubmissions = pgTable("form_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id),
  formId: text("form_id").notNull(),
  data: jsonb("data").$type<FormData>().default({ email: "", name: "", message: "" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const interactions = pgTable("interactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id),
  type: text("type").notNull(),
  data: jsonb("data").$type<InteractionData>().default({ type: "default" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}); 