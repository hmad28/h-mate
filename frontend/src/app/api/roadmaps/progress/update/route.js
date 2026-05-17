import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { roadmaps, roadmapProgress } from "@/lib/schema";
import { getCurrentUser } from "@/lib/auth";
import { awardGamificationEvent } from "@/lib/gamification";
import { and, eq } from "drizzle-orm";

function isValidUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value
  );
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

    const { roadmapId, completedPhases, completedSkills, progressPercentage } =
      await request.json();

    if (!roadmapId || !isValidUuid(roadmapId)) {
      return NextResponse.json(
        { error: "roadmapId harus berformat UUID yang valid" },
        { status: 400 }
      );
    }

    if (!Array.isArray(completedPhases)) {
      return NextResponse.json(
        { error: "completedPhases harus berupa array" },
        { status: 400 }
      );
    }

    if (!Array.isArray(completedSkills)) {
      return NextResponse.json(
        { error: "completedSkills harus berupa array" },
        { status: 400 }
      );
    }

    if (
      typeof progressPercentage !== "number" ||
      progressPercentage < 0 ||
      progressPercentage > 100
    ) {
      return NextResponse.json(
        { error: "progressPercentage harus angka antara 0-100" },
        { status: 400 }
      );
    }

    const [roadmap] = await db
      .select({ id: roadmaps.id })
      .from(roadmaps)
      .where(and(eq(roadmaps.id, roadmapId), eq(roadmaps.userId, user.id)))
      .limit(1);

    if (!roadmap) {
      return NextResponse.json(
        { error: "Roadmap tidak ditemukan" },
        { status: 404 }
      );
    }

    const [updatedProgress] = await db
      .update(roadmapProgress)
      .set({
        completedPhases,
        completedSkills,
        progressPercentage,
        lastUpdatedAt: new Date(),
      })
      .where(
        and(
          eq(roadmapProgress.roadmapId, roadmapId),
          eq(roadmapProgress.userId, user.id)
        )
      )
      .returning();

    if (!updatedProgress) {
      return NextResponse.json(
        { error: "Progress roadmap tidak ditemukan" },
        { status: 404 }
      );
    }

    await awardGamificationEvent(user.id, "roadmap_progress").catch((error) => {
      console.warn("Gamification reward failed:", error);
    });

    return NextResponse.json({
      success: true,
      data: updatedProgress,
    });
  } catch (error) {
    console.error("❌ Update roadmap progress error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui progress roadmap" },
      { status: 500 }
    );
  }
}
