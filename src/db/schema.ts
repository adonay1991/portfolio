import {
	pgTable,
	uuid,
	timestamp,
	text,
	jsonb,
	boolean,
	integer,
	varchar,
} from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
	id: uuid("id").defaultRandom().primaryKey(),
	email: varchar("email", { length: 255 }).unique(),
	name: varchar("name", { length: 255 }),
	company: varchar("company", { length: 255 }),
	role: varchar("role", { length: 255 }),
	firstSeen: timestamp("first_seen").defaultNow(),
	lastSeen: timestamp("last_seen").defaultNow(),
	source: varchar("source", { length: 255 }),
	status: varchar("status", { length: 50 }).default("new"),
});

export const formSubmissions = pgTable("form_submissions", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	serviceType: varchar("service_type", { length: 50 }).notNull(),
	description: text("description"),
	hasDecisionAuthority: boolean("has_decision_authority"),
	acceptsPrepayment: boolean("accepts_prepayment"),
	acceptsNDA: boolean("accepts_nda"),
	status: varchar("status", { length: 50 }).default("pending"),
	submittedAt: timestamp("submitted_at").defaultNow(),
});

export const formProgress = pgTable("form_progress", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	sessionId: uuid("session_id"),
	currentStep: varchar("current_step", { length: 50 }),
	formData: jsonb("form_data"),
	timeSpent: integer("time_spent"), // en segundos
	lastUpdated: timestamp("last_updated").defaultNow(),
	completed: boolean("completed").default(false),
});

export const blogReads = pgTable("blog_reads", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	postSlug: varchar("post_slug", { length: 255 }).notNull(),
	readTime: integer("read_time"), 
	completionRate: integer("completion_rate"),
	timestamp: timestamp("timestamp").defaultNow(),
});