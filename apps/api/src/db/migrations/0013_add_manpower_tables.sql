CREATE TYPE "public"."applicant_status" AS ENUM('new', 'shortlisted', 'screening', 'medical', 'visa', 'deployed', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."job_gender" AS ENUM('Any', 'Male', 'Female');--> statement-breakpoint
CREATE TYPE "public"."job_region" AS ENUM('GULF', 'EUROPE', 'ASIA', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."job_status" AS ENUM('draft', 'active', 'expired', 'closed');--> statement-breakpoint
CREATE TYPE "public"."job_type" AS ENUM('Full-time', 'Contract', 'Part-time');--> statement-breakpoint
CREATE TABLE "applicants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"job_id" uuid,
	"full_name" varchar(255) NOT NULL,
	"phone" varchar(50) NOT NULL,
	"email" varchar(255) NOT NULL,
	"date_of_birth" date,
	"gender" varchar(20),
	"marital_status" varchar(20),
	"passport_number" varchar(50),
	"passport_expiry" date,
	"province" varchar(100),
	"district" varchar(100),
	"current_address" text,
	"education_level" varchar(100),
	"height_cm" integer,
	"weight_kg" integer,
	"message" text,
	"status" "applicant_status" DEFAULT 'new' NOT NULL,
	"admin_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"icon" varchar(100),
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_countries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"code" varchar(10),
	"flag_emoji" varchar(16),
	"image_key" varchar(500),
	"region" "job_region" DEFAULT 'OTHER' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(500) NOT NULL,
	"slug" varchar(500) NOT NULL,
	"company" varchar(255) NOT NULL,
	"country_id" uuid NOT NULL,
	"category_id" uuid,
	"job_type" "job_type" DEFAULT 'Full-time' NOT NULL,
	"gender" "job_gender" DEFAULT 'Any' NOT NULL,
	"salary_amount" integer,
	"salary_currency" varchar(10) DEFAULT 'QAR' NOT NULL,
	"salary_period" varchar(20) DEFAULT 'month' NOT NULL,
	"vacancies" integer DEFAULT 1 NOT NULL,
	"lt_number" varchar(100),
	"posted_date" date,
	"deadline" date,
	"requirements" text,
	"benefits" text[],
	"experience" varchar(255),
	"education" varchar(255),
	"age_min" integer,
	"age_max" integer,
	"newspaper_ad_image" varchar(500),
	"featured" boolean DEFAULT false NOT NULL,
	"status" "job_status" DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "jobs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "applicants" ADD CONSTRAINT "applicants_job_id_jobs_id_fk" FOREIGN KEY ("job_id") REFERENCES "public"."jobs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_country_id_job_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."job_countries"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_category_id_job_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."job_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "applicants_job_idx" ON "applicants" USING btree ("job_id");--> statement-breakpoint
CREATE INDEX "applicants_status_idx" ON "applicants" USING btree ("status");--> statement-breakpoint
CREATE INDEX "brands_sort_order_idx" ON "brands" USING btree ("sort_order");--> statement-breakpoint
CREATE INDEX "brands_is_active_idx" ON "brands" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "job_categories_sort_order_idx" ON "job_categories" USING btree ("sort_order");--> statement-breakpoint
CREATE INDEX "job_countries_region_idx" ON "job_countries" USING btree ("region");--> statement-breakpoint
CREATE INDEX "job_countries_sort_order_idx" ON "job_countries" USING btree ("sort_order");--> statement-breakpoint
CREATE INDEX "jobs_slug_idx" ON "jobs" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "jobs_country_idx" ON "jobs" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "jobs_category_idx" ON "jobs" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "jobs_status_idx" ON "jobs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "jobs_featured_idx" ON "jobs" USING btree ("featured");