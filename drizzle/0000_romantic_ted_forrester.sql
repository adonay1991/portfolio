CREATE TABLE "blog_reads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid,
	"post_slug" varchar(255) NOT NULL,
	"read_time" integer,
	"completion_rate" integer,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid,
	"type" varchar(100) NOT NULL,
	"page" varchar(255),
	"data" jsonb,
	"timestamp" timestamp DEFAULT now(),
	"session_id" uuid
);
--> statement-breakpoint
CREATE TABLE "form_progress" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid,
	"session_id" uuid,
	"current_step" varchar(50),
	"form_data" jsonb,
	"time_spent" integer,
	"last_updated" timestamp DEFAULT now(),
	"completed" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "form_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid,
	"service_type" varchar(50) NOT NULL,
	"description" text,
	"has_decision_authority" boolean,
	"accepts_prepayment" boolean,
	"accepts_nda" boolean,
	"status" varchar(50) DEFAULT 'pending',
	"submitted_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255),
	"name" varchar(255),
	"company" varchar(255),
	"role" varchar(255),
	"first_seen" timestamp DEFAULT now(),
	"last_seen" timestamp DEFAULT now(),
	"source" varchar(255),
	"status" varchar(50) DEFAULT 'new',
	CONSTRAINT "leads_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "blog_reads" ADD CONSTRAINT "blog_reads_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_progress" ADD CONSTRAINT "form_progress_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;