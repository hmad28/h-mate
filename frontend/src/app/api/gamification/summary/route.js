import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getGamificationSummary } from "@/lib/gamification";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 }
      );
    }

    const summary = await getGamificationSummary(user.id);

    return NextResponse.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    console.error("Get gamification summary error:", error);
    return NextResponse.json(
      { error: "Gagal memuat gamification" },
      { status: 500 }
    );
  }
}
