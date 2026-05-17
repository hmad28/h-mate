import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser, getSession } from "@/lib/auth";
import { awardGamificationEvent } from "@/lib/gamification";
import { userProfiles, users } from "@/lib/schema";
import { eq } from "drizzle-orm";

function normalizeCareerInterest(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, 80);
}

async function syncSessionOnboarding(user) {
  const session = await getSession();

  if (!session.user) {
    return;
  }

  session.user = {
    ...session.user,
    onboardingCompleted: user.onboardingCompleted,
  };
  await session.save();
}

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const [profile] = await db
      .select({
        interests: userProfiles.interests,
      })
      .from(userProfiles)
      .where(eq(userProfiles.userId, user.id))
      .limit(1);

    await syncSessionOnboarding(user);

    return NextResponse.json({
      success: true,
      data: {
        onboardingCompleted: user.onboardingCompleted,
        onboardingCompletedAt: user.onboardingCompletedAt,
        interests: Array.isArray(profile?.interests) ? profile.interests : [],
      },
    });
  } catch (error) {
    console.error("Get onboarding status error:", error);
    return NextResponse.json(
      { error: "Gagal memuat status onboarding" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const { careerInterest } = await request.json();
    const normalizedInterest = normalizeCareerInterest(careerInterest);

    if (!normalizedInterest) {
      return NextResponse.json(
        { error: "Pilih bidang karier yang kamu minati" },
        { status: 400 }
      );
    }

    const [profile] = await db
      .select()
      .from(userProfiles)
      .where(eq(userProfiles.userId, user.id))
      .limit(1);

    const existingInterests = Array.isArray(profile?.interests)
      ? profile.interests
      : [];
    const nextInterests = Array.from(
      new Set([normalizedInterest, ...existingInterests])
    );

    if (profile) {
      await db
        .update(userProfiles)
        .set({
          interests: nextInterests,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, user.id));
    } else {
      await db.insert(userProfiles).values({
        userId: user.id,
        interests: nextInterests,
      });
    }

    const completedAt = new Date();
    const [updatedUser] = await db
      .update(users)
      .set({
        onboardingCompleted: true,
        onboardingCompletedAt: completedAt,
        updatedAt: completedAt,
      })
      .where(eq(users.id, user.id))
      .returning({
        id: users.id,
        onboardingCompleted: users.onboardingCompleted,
        onboardingCompletedAt: users.onboardingCompletedAt,
      });

    if (!updatedUser) {
      return NextResponse.json(
        { error: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    await syncSessionOnboarding(updatedUser);

    await awardGamificationEvent(user.id, "onboarding").catch((error) => {
      console.warn("Gamification reward failed:", error);
    });

    return NextResponse.json({
      success: true,
      data: {
        onboardingCompleted: updatedUser.onboardingCompleted,
        onboardingCompletedAt: updatedUser.onboardingCompletedAt,
        interests: nextInterests,
      },
    });
  } catch (error) {
    console.error("Complete onboarding error:", error);
    return NextResponse.json(
      { error: "Gagal menyelesaikan onboarding" },
      { status: 500 }
    );
  }
}
