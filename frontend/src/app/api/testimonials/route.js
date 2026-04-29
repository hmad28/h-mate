import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { summaryRatings, users } from "@/lib/schema";
import { eq, and, gte, desc, isNotNull } from "drizzle-orm";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "6");

    // Query testimonials dengan rating >= 4
    const testimonials = await db
      .select({
        id: summaryRatings.id,
        rating: summaryRatings.rating,
        feedback: summaryRatings.feedbackReason,
        username: users.username,
        age: users.age,
        createdAt: summaryRatings.createdAt,
      })
      .from(summaryRatings)
      .innerJoin(users, eq(summaryRatings.userId, users.id))
      .where(
        and(
          gte(summaryRatings.rating, 4),
          eq(summaryRatings.isAccurate, true),
          isNotNull(summaryRatings.feedbackReason)
        )
      )
      .orderBy(desc(summaryRatings.createdAt))
      .limit(limit);

    // Transform data
    const formattedTestimonials = testimonials.map((t) => {
      let role = "Pengguna";
      if (t.age <= 15) role = "Siswa SMP";
      else if (t.age <= 18) role = "Siswa SMA";
      else if (t.age <= 22) role = "Mahasiswa";
      else role = "Fresh Graduate";

      const avatar = t.username.substring(0, 2).toUpperCase();

      return {
        id: t.id,
        name: t.username,
        role: role,
        avatar: avatar,
        text: t.feedback,
        rating: t.rating,
        createdAt: t.createdAt,
      };
    });

    return NextResponse.json({
      success: true,
      message: "Testimonials fetched successfully",
      data: formattedTestimonials,
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil testimonials",
        data: null,
      },
      { status: 500 }
    );
  }
}
