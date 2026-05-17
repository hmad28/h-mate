import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  courseProgress,
  dailyQuests,
  gamificationProfiles,
  userProfiles,
  users,
} from "@/lib/schema";

const XP_PER_LEVEL = 500;

const EVENT_REWARDS = {
  onboarding: { xp: 80, coins: 20 },
  test_completed: { xp: 120, coins: 40 },
  conversation_saved: { xp: 15, coins: 5 },
  roadmap_progress: { xp: 60, coins: 15 },
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function calculateLevel(xp = 0) {
  return Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
}

export function calculateRank(xp = 0) {
  if (xp >= 5000) return "Diamond";
  if (xp >= 3000) return "Platinum";
  if (xp >= 1500) return "Gold";
  if (xp >= 600) return "Silver";
  return "Bronze";
}

function nextLevelProgress(xp = 0) {
  const level = calculateLevel(xp);
  const currentLevelXp = (level - 1) * XP_PER_LEVEL;
  const progressXp = xp - currentLevelXp;
  const remainingXp = XP_PER_LEVEL - progressXp;

  return {
    level,
    nextLevel: level + 1,
    progressXp,
    remainingXp,
    progressPercentage: Math.min(100, Math.round((progressXp / XP_PER_LEVEL) * 100)),
  };
}

function buildCoursePath(trackTitle) {
  return [
    {
      title: "Career Fit",
      status: "done",
      description: `Validasi arah ${trackTitle}.`,
    },
    {
      title: "Core Skill Sprint",
      status: "active",
      description: "Selesaikan lesson dasar dan latihan singkat.",
    },
    {
      title: "Portfolio Mission",
      status: "locked",
      description: "Buat artefak portfolio pertama.",
    },
    {
      title: "Interview Lab",
      status: "locked",
      description: "Latihan jawaban dan studi kasus.",
    },
    {
      title: "Career League",
      status: "locked",
      description: "Naik rank dari progress belajar nyata.",
    },
  ];
}

async function getCareerFocus(userId) {
  const [profile] = await db
    .select({
      interests: userProfiles.interests,
      careerMatches: userProfiles.careerMatches,
    })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);

  if (Array.isArray(profile?.interests) && profile.interests[0]) {
    return profile.interests[0];
  }

  if (Array.isArray(profile?.careerMatches) && profile.careerMatches[0]?.title) {
    return profile.careerMatches[0].title;
  }

  return "Career Builder";
}

async function ensureProfile(userId) {
  const [existing] = await db
    .select()
    .from(gamificationProfiles)
    .where(eq(gamificationProfiles.userId, userId))
    .limit(1);

  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(gamificationProfiles)
    .values({
      userId,
      xp: 0,
      coins: 0,
      level: 1,
      rank: "Bronze",
      streak: 0,
      lastActiveDate: todayKey(),
    })
    .returning();

  return created;
}

async function ensureDailyQuest(userId) {
  const questDate = todayKey();
  const [existing] = await db
    .select()
    .from(dailyQuests)
    .where(and(eq(dailyQuests.userId, userId), eq(dailyQuests.questDate, questDate)))
    .limit(1);

  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(dailyQuests)
    .values({
      userId,
      questDate,
      questKey: "complete_2_lessons",
      title: "Complete 2 focused lessons",
      target: 2,
      progress: 0,
      rewardXp: 50,
      rewardCoins: 20,
    })
    .returning();

  return created;
}

async function ensureCourse(userId) {
  const trackTitle = await getCareerFocus(userId);
  const [existing] = await db
    .select()
    .from(courseProgress)
    .where(eq(courseProgress.userId, userId))
    .limit(1);

  if (existing) {
    if (existing.trackTitle === trackTitle) {
      return existing;
    }

    const [updated] = await db
      .update(courseProgress)
      .set({
        trackTitle,
        path: buildCoursePath(trackTitle),
        updatedAt: new Date(),
      })
      .where(eq(courseProgress.userId, userId))
      .returning();

    return updated;
  }

  const [created] = await db
    .insert(courseProgress)
    .values({
      userId,
      trackTitle,
      path: buildCoursePath(trackTitle),
      completedNodes: 1,
      unlockedNodes: 2,
      activeNode: 1,
    })
    .returning();

  return created;
}

async function addReward(userId, reward) {
  const profile = await ensureProfile(userId);
  const nextXp = profile.xp + reward.xp;
  const nextCoins = profile.coins + reward.coins;
  const nextLevel = calculateLevel(nextXp);
  const nextRank = calculateRank(nextXp);

  const [updated] = await db
    .update(gamificationProfiles)
    .set({
      xp: nextXp,
      coins: nextCoins,
      level: nextLevel,
      rank: nextRank,
      lastActiveDate: todayKey(),
      updatedAt: new Date(),
    })
    .where(eq(gamificationProfiles.userId, userId))
    .returning();

  return updated;
}

export async function awardGamificationEvent(userId, eventName) {
  const reward = EVENT_REWARDS[eventName];

  if (!reward) {
    return null;
  }

  return addReward(userId, reward);
}

export async function completeDailyQuestStep(userId) {
  const quest = await ensureDailyQuest(userId);
  const nextProgress = Math.min(quest.target, quest.progress + 1);
  const justCompleted = nextProgress >= quest.target && !quest.claimed;

  const [updatedQuest] = await db
    .update(dailyQuests)
    .set({
      progress: nextProgress,
      completed: nextProgress >= quest.target,
      claimed: justCompleted ? true : quest.claimed,
      updatedAt: new Date(),
    })
    .where(eq(dailyQuests.id, quest.id))
    .returning();

  let reward = null;
  if (justCompleted) {
    reward = await addReward(userId, {
      xp: quest.rewardXp,
      coins: quest.rewardCoins,
    });

    await db
      .update(courseProgress)
      .set({
        completedNodes: 2,
        unlockedNodes: 3,
        activeNode: 2,
        path: buildCoursePath(await getCareerFocus(userId)).map((node, index) => ({
          ...node,
          status: index < 2 ? "done" : index === 2 ? "active" : "locked",
        })),
        updatedAt: new Date(),
      })
      .where(eq(courseProgress.userId, userId));
  }

  return {
    quest: updatedQuest,
    reward,
  };
}

export async function getGamificationSummary(userId) {
  const [profile, quest, course] = await Promise.all([
    ensureProfile(userId),
    ensureDailyQuest(userId),
    ensureCourse(userId),
  ]);

  const leaderboard = await db
    .select({
      userId: gamificationProfiles.userId,
      username: users.username,
      xp: gamificationProfiles.xp,
      coins: gamificationProfiles.coins,
      level: gamificationProfiles.level,
      rank: gamificationProfiles.rank,
    })
    .from(gamificationProfiles)
    .leftJoin(users, eq(gamificationProfiles.userId, users.id))
    .orderBy(desc(gamificationProfiles.xp))
    .limit(5);

  const levelProgress = nextLevelProgress(profile.xp);
  const position =
    leaderboard.findIndex((row) => row.userId === userId) + 1 || null;

  return {
    profile: {
      ...profile,
      ...levelProgress,
    },
    quest: {
      ...quest,
      progressPercentage: Math.round((quest.progress / quest.target) * 100),
    },
    course,
    leaderboard,
    position,
  };
}
