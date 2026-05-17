CREATE TABLE "gamification_profiles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "xp" integer DEFAULT 0 NOT NULL,
  "coins" integer DEFAULT 0 NOT NULL,
  "level" integer DEFAULT 1 NOT NULL,
  "rank" varchar(30) DEFAULT 'Bronze' NOT NULL,
  "streak" integer DEFAULT 0 NOT NULL,
  "last_active_date" varchar(10),
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "gamification_profiles_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "daily_quests" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "quest_date" varchar(10) NOT NULL,
  "quest_key" varchar(80) NOT NULL,
  "title" varchar(255) NOT NULL,
  "target" integer DEFAULT 2 NOT NULL,
  "progress" integer DEFAULT 0 NOT NULL,
  "reward_xp" integer DEFAULT 50 NOT NULL,
  "reward_coins" integer DEFAULT 20 NOT NULL,
  "completed" boolean DEFAULT false NOT NULL,
  "claimed" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "course_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "track_title" varchar(160) NOT NULL,
  "path" jsonb NOT NULL,
  "completed_nodes" integer DEFAULT 1 NOT NULL,
  "unlocked_nodes" integer DEFAULT 2 NOT NULL,
  "active_node" integer DEFAULT 1 NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "course_progress_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
ALTER TABLE "gamification_profiles" ADD CONSTRAINT "gamification_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "daily_quests" ADD CONSTRAINT "daily_quests_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
--> statement-breakpoint
ALTER TABLE "course_progress" ADD CONSTRAINT "course_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
