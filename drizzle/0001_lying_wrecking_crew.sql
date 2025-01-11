CREATE TABLE "interactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid,
	"session_id" uuid,
	"type" varchar(50) NOT NULL,
	"x" integer,
	"y" integer,
	"viewport_width" integer,
	"viewport_height" integer,
	"element_selector" text,
	"element_text" text,
	"url" text,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "performance_metrics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid,
	"name" varchar(100) NOT NULL,
	"value" numeric(10, 2),
	"rating" varchar(20),
	"entry_type" varchar(50),
	"url" text,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "resource_metrics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid,
	"type" varchar(50) NOT NULL,
	"url" text,
	"duration" numeric(10, 2),
	"size" integer,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "interactions" ADD CONSTRAINT "interactions_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE no action ON UPDATE no action;