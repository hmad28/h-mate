import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { sendVerificationForUser } from "@/lib/emailVerification";
import { eq } from "drizzle-orm";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const { email } = await request.json();
    const normalizedEmail = String(email || "").trim().toLowerCase();

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { error: "Format email tidak valid" },
        { status: 400 }
      );
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    if (!user) {
      return NextResponse.json({
        message: "Jika email terdaftar, link verifikasi akan dikirim.",
      });
    }

    if (user.emailVerifiedAt) {
      return NextResponse.json({
        message: "Email sudah terverifikasi. Silakan login.",
        alreadyVerified: true,
      });
    }

    const emailDelivery = await sendVerificationForUser({ request, user });

    return NextResponse.json({
      message: emailDelivery.sent
        ? "Link verifikasi sudah dikirim ulang."
        : "Link belum bisa dikirim. Provider email belum siap.",
      emailDelivery,
    });
  } catch (error) {
    console.error("Resend verification error:", error);
    return NextResponse.json(
      { error: "Gagal mengirim ulang verifikasi" },
      { status: 500 }
    );
  }
}
