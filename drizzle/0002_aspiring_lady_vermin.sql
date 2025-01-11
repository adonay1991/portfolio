ALTER TABLE "blog_reads" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "form_progress" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "form_submissions" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "interactions" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "leads" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "performance_metrics" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "resource_metrics" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "blog_reads" CASCADE;--> statement-breakpoint
DROP TABLE "form_progress" CASCADE;--> statement-breakpoint
DROP TABLE "form_submissions" CASCADE;--> statement-breakpoint
DROP TABLE "interactions" CASCADE;--> statement-breakpoint
DROP TABLE "leads" CASCADE;--> statement-breakpoint
DROP TABLE "performance_metrics" CASCADE;--> statement-breakpoint
DROP TABLE "resource_metrics" CASCADE;--> statement-breakpoint
ALTER TABLE "events" DROP CONSTRAINT "events_lead_id_leads_id_fk";
--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "type" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "page" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "data" SET DEFAULT '{}'::jsonb;--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "timestamp" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "events" ALTER COLUMN "session_id" SET NOT NULL;