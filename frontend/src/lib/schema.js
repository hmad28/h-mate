import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  text,
  jsonb,
  boolean,
  real,
} from "drizzle-orm/pg-core";

// ===== USERS TABLE =====
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 255 }),
  age: integer("age"),
  authProvider: varchar("auth_provider", { length: 30 }).default("password").notNull(),
  googleId: varchar("google_id", { length: 255 }).unique(),
  avatarUrl: text("avatar_url"),
  emailVerifiedAt: timestamp("email_verified_at"),
  isAdmin: boolean("is_admin").default(false).notNull(),
  onboardingCompleted: boolean("onboarding_completed").default(false).notNull(),
  onboardingCompletedAt: timestamp("onboarding_completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== EMAIL VERIFICATION TOKENS TABLE =====
export const emailVerificationTokens = pgTable("email_verification_tokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: varchar("token_hash", { length: 255 }).notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== CONVERSATIONS TABLE =====
export const conversations = pgTable("conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 20 }).notNull(), // 'user' | 'assistant'
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== USER PROFILES TABLE =====
export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),

  // AI-generated analysis (JSON)
  personalityTraits: jsonb("personality_traits"), // {creative: true, analytical: false, ...}
  interests: jsonb("interests"), // ['gaming', 'design', 'music']
  skills: jsonb("skills"), // ['communication', 'problem-solving']
  workPreferences: jsonb("work_preferences"), // {lightWorkload: true, remote: true, ...}
  careerMatches: jsonb("career_matches"), // [{title, score, reasoning}, ...]

  // Metadata
  lastAnalyzedAt: timestamp("last_analyzed_at"),
  aiConfidenceScore: integer("ai_confidence_score").default(0), // 0-100
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  aiSummary: jsonb("ai_summary"), // Full AI-generated summary
  summaryGeneratedAt: timestamp("summary_generated_at"), // Waktu terakhir di-generate
});

// ===== TEST RESULTS TABLE =====
export const testResults = pgTable("test_results", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  testType: varchar("test_type", { length: 50 }).notNull(), // 'minat_bakat' | 'mini_test'
  questions: jsonb("questions").notNull(), // array of questions
  answers: jsonb("answers").notNull(), // array of answers
  aiAnalysis: jsonb("ai_analysis").notNull(), // full analysis result
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== CAREER SUMMARIES TABLE =====
export const careerSummaries = pgTable("career_summaries", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  summaryText: text("summary_text").notNull(),
  sourceType: varchar("source_type", { length: 20 }).notNull(), // 'test' | 'conversation' | 'combined'
  version: integer("version").default(1).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== SUMMARY RATINGS TABLE =====
export const summaryRatings = pgTable("summary_ratings", {
  id: uuid("id").defaultRandom().primaryKey(),
  summaryId: uuid("summary_id"),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(), // 1-5
  isAccurate: boolean("is_accurate").notNull(),
  feedbackReason: text("feedback_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== ROADMAPS TABLE =====
export const roadmaps = pgTable("roadmaps", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  targetRole: varchar("target_role", { length: 255 }).notNull(),
  currentStatus: varchar("current_status", { length: 50 }).notNull(), // 'pelajar' | 'profesional'
  roadmapData: jsonb("roadmap_data").notNull(), // full roadmap JSON
  estimatedTime: varchar("estimated_time", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== ROADMAP PROGRESS TABLE =====
export const roadmapProgress = pgTable("roadmap_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  roadmapId: uuid("roadmap_id")
    .notNull()
    .references(() => roadmaps.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  completedPhases: jsonb("completed_phases").notNull(), // [0, 1, 3] (phase indices)
  completedSkills: jsonb("completed_skills").notNull(), // ['HTML', 'CSS', 'JS']
  progressPercentage: integer("progress_percentage").default(0).notNull(),
  lastUpdatedAt: timestamp("last_updated_at").defaultNow().notNull(),
});

// ===== ROADMAP CONSULTATIONS TABLE =====
export const roadmapConsultations = pgTable("roadmap_consultations", {
  id: uuid("id").defaultRandom().primaryKey(),
  roadmapId: uuid("roadmap_id")
    .notNull()
    .references(() => roadmaps.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 20 }).notNull(), // 'user' | 'assistant'
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== GAMIFICATION PROFILES TABLE =====
export const gamificationProfiles = pgTable("gamification_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  xp: integer("xp").default(0).notNull(),
  coins: integer("coins").default(0).notNull(),
  level: integer("level").default(1).notNull(),
  rank: varchar("rank", { length: 30 }).default("Bronze").notNull(),
  streak: integer("streak").default(0).notNull(),
  lastActiveDate: varchar("last_active_date", { length: 10 }),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== DAILY QUESTS TABLE =====
export const dailyQuests = pgTable("daily_quests", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  questDate: varchar("quest_date", { length: 10 }).notNull(),
  questKey: varchar("quest_key", { length: 80 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  target: integer("target").default(2).notNull(),
  progress: integer("progress").default(0).notNull(),
  rewardXp: integer("reward_xp").default(50).notNull(),
  rewardCoins: integer("reward_coins").default(20).notNull(),
  completed: boolean("completed").default(false).notNull(),
  claimed: boolean("claimed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== COURSE PROGRESS TABLE =====
export const courseProgress = pgTable("course_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  trackTitle: varchar("track_title", { length: 160 }).notNull(),
  path: jsonb("path").notNull(),
  completedNodes: integer("completed_nodes").default(1).notNull(),
  unlockedNodes: integer("unlocked_nodes").default(2).notNull(),
  activeNode: integer("active_node").default(1).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
