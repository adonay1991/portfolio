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
  email: text("email").unique().notNull(),
  name: text("name").notNull(),
  company: text("company"),
  role: text("role"),
  source: text("source").default("contact_form"),
  status: text("status").default("new").notNull(), // new, contacted, qualified, proposal, negotiation, won, lost
  score: text("score"), // lead scoring based on behavior
  notes: text("notes"),
  lastContactedAt: timestamp("last_contacted_at"),
  nextFollowUpAt: timestamp("next_follow_up_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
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

// Contact form submissions with full details
export const contactSubmissions = pgTable("contact_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  message: text("message").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  referrer: text("referrer"),
  utmSource: text("utm_source"),
  utmMedium: text("utm_medium"),
  utmCampaign: text("utm_campaign"),
  processed: text("processed").default("false").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Lead activities for tracking all interactions
export const leadActivities = pgTable("lead_activities", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id).notNull(),
  type: text("type").notNull(), // email_sent, email_opened, replied, meeting_scheduled, proposal_sent, etc.
  subject: text("subject"),
  description: text("description"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Email templates for automated follow-ups
export const emailTemplates = pgTable("email_templates", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  triggerDay: text("trigger_day"), // Day after submission to send (1, 3, 7, etc.)
  isActive: text("is_active").default("true").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}); 