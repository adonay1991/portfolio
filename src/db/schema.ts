import {
	pgTable,
	uuid,
	timestamp,
	text,
	jsonb,
	boolean,
	integer,
	varchar,
	decimal,
} from "drizzle-orm/pg-core";

// Tabla para leads/usuarios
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

// Tabla para eventos de tracking
export const events = pgTable("events", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	type: varchar("type", { length: 100 }).notNull(),
	page: varchar("page", { length: 255 }),
	data: jsonb("data"),
	timestamp: timestamp("timestamp").defaultNow(),
	sessionId: uuid("session_id"),
});

// Tabla para submissions del formulario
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

// Tabla para tracking del progreso del formulario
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

// Tabla para tracking de lecturas del blog
export const blogReads = pgTable("blog_reads", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	postSlug: varchar("post_slug", { length: 255 }).notNull(),
	readTime: integer("read_time"), // en segundos
	completionRate: integer("completion_rate"), // porcentaje 0-100
	timestamp: timestamp("timestamp").defaultNow(),
});

// Tabla para tracking de interacciones (heatmap)
export const interactions = pgTable("interactions", {
	id: uuid("id").defaultRandom().primaryKey(),
	leadId: uuid("lead_id").references(() => leads.id),
	sessionId: uuid("session_id"),
	type: varchar("type", { length: 50 }).notNull(), // move, click, scroll
	x: integer("x"),
	y: integer("y"),
	viewportWidth: integer("viewport_width"),
	viewportHeight: integer("viewport_height"),
	elementSelector: text("element_selector"),
	elementText: text("element_text"),
	url: text("url"),
	timestamp: timestamp("timestamp").defaultNow(),
});

// Tabla para métricas de rendimiento
export const performanceMetrics = pgTable("performance_metrics", {
	id: uuid("id").defaultRandom().primaryKey(),
	sessionId: uuid("session_id"),
	name: varchar("name", { length: 100 }).notNull(),
	value: decimal("value", { precision: 10, scale: 2 }),
	rating: varchar("rating", { length: 20 }), // good, needs-improvement, poor
	entryType: varchar("entry_type", { length: 50 }),
	url: text("url"),
	timestamp: timestamp("timestamp").defaultNow(),
});

// Tabla para métricas de recursos
export const resourceMetrics = pgTable("resource_metrics", {
	id: uuid("id").defaultRandom().primaryKey(),
	sessionId: uuid("session_id"),
	type: varchar("type", { length: 50 }).notNull(), // script, style, image, etc.
	url: text("url"),
	duration: decimal("duration", { precision: 10, scale: 2 }),
	size: integer("size"),
	timestamp: timestamp("timestamp").defaultNow(),
});
