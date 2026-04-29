// frontend/src/app/api/ratings/route.js

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { summaryRatings, userProfiles } from "@/lib/schema";
import { getCurrentUser } from "@/lib/auth";
import { eq, and } from "drizzle-orm";

function isValidUUID(uuid) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

export async function POST(req) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { profileId, isAccurate, feedbackReason, rating } = body;

    if (!profileId) {
      return NextResponse.json(
        { error: "profileId wajib diisi" },
        { status: 400 }
      );
    }

    if (!isValidUUID(profileId)) {
      return NextResponse.json(
        { error: "profileId harus berformat UUID yang valid" },
        { status: 400 }
      );
    }

    if (isAccurate === null || isAccurate === undefined) {
      return NextResponse.json(
        { error: "isAccurate wajib diisi (true/false)" },
        { status: 400 }
      );
    }

    if (!feedbackReason || feedbackReason.trim().length < 10) {
      return NextResponse.json(
        { error: "Feedback minimal 10 karakter" },
        { status: 400 }
      );
    }

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating harus antara 1-5" },
        { status: 400 }
      );
    }

    const [profile] = await db
      .select({
        id: userProfiles.id,
        userId: userProfiles.userId,
      })
      .from(userProfiles)
      .where(
        and(eq(userProfiles.id, profileId), eq(userProfiles.userId, user.id))
      )
      .limit(1);

    if (!profile) {
      return NextResponse.json(
        { error: "Profile tidak ditemukan untuk user ini" },
        { status: 404 }
      );
    }

    const [result] = await db
      .insert(summaryRatings)
      .values({
        summaryId: profileId,
        userId: user.id,
        rating,
        isAccurate,
        feedbackReason: feedbackReason.trim(),
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        message: "Rating berhasil disimpan",
        data: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error saving rating:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan rating", details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const summaryId = searchParams.get("summaryId");
    const checkRating = searchParams.get("checkRating");

    if (summaryId && checkRating === "true") {
      if (!isValidUUID(summaryId)) {
        return NextResponse.json(
          { error: "summaryId harus berformat UUID yang valid" },
          { status: 400 }
        );
      }

      const existingRating = await db
        .select()
        .from(summaryRatings)
        .where(
          and(
            eq(summaryRatings.summaryId, summaryId),
            eq(summaryRatings.userId, user.id)
          )
        )
        .limit(1);

      if (existingRating.length === 0) {
        return NextResponse.json(
          { data: null, hasRated: false },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          data: existingRating[0],
          hasRated: true,
        },
        { status: 200 }
      );
    }

    const [profile] = await db
      .select({
        id: userProfiles.id,
        userId: userProfiles.userId,
        personalityTraits: userProfiles.personalityTraits,
        interests: userProfiles.interests,
        skills: userProfiles.skills,
        workPreferences: userProfiles.workPreferences,
        careerMatches: userProfiles.careerMatches,
        aiSummary: userProfiles.aiSummary,
        summaryGeneratedAt: userProfiles.summaryGeneratedAt,
        updatedAt: userProfiles.updatedAt,
        lastAnalyzedAt: userProfiles.lastAnalyzedAt,
        aiConfidenceScore: userProfiles.aiConfidenceScore,
      })
      .from(userProfiles)
      .where(eq(userProfiles.userId, user.id))
      .limit(1);

    if (!profile) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Profile tidak ditemukan. Silakan selesaikan tes terlebih dahulu.",
          data: null,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("❌ Error in GET:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data", details: error.message },
      { status: 500 }
    );
  }
}
