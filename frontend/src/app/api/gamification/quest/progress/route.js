import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import {
  completeDailyQuestStep,
  getGamificationSummary,
} from "@/lib/gamification";

export async function POST() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const result = await completeDailyQuestStep(user.id);
    const summary = await getGamificationSummary(user.id);

    return NextResponse.json({
      success: true,
      data: {
        ...summary,
        questResult: result,
      },
    });
  } catch (error) {
    console.error("Update daily quest error:", error);
    return NextResponse.json(
      { error: "Gagal update daily quest" },
      { status: 500 }
    );
  }
}
