import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { verifyPassword, getSession } from "@/lib/auth";
import { eq, or } from "drizzle-orm";

export async function POST(request) {
  try {
    const { identifier, username, password } = await request.json();
    const rawIdentifier = String(identifier || username || "").trim();
    const normalizedIdentifier = rawIdentifier.toLowerCase();

    if (!normalizedIdentifier || !password) {
      return NextResponse.json(
        { error: "Email/username dan password harus diisi" },
        { status: 400 }
      );
    }

    const [user] = await db
      .select()
      .from(users)
      .where(
        or(
          eq(users.username, normalizedIdentifier),
          eq(users.email, normalizedIdentifier)
        )
      )
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "Email/username atau password salah" },
        { status: 401 }
      );
    }

    if (!user.password) {
      return NextResponse.json(
        { error: "Akun ini memakai Google Login" },
        { status: 401 }
      );
    }

    if (user.authProvider === "password" && !user.emailVerifiedAt) {
      return NextResponse.json(
        {
          error: "Email belum diverifikasi. Cek inbox atau kirim ulang verifikasi.",
          code: "email_unverified",
          email: user.email,
        },
        { status: 403 }
      );
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Email/username atau password salah" },
        { status: 401 }
      );
    }

    const session = await getSession();
    session.user = {
      id: user.id,
      email: user.email,
      username: user.username,
      authProvider: user.authProvider,
      avatarUrl: user.avatarUrl,
      emailVerifiedAt: user.emailVerifiedAt,
      isAdmin: user.isAdmin,
      onboardingCompleted: user.onboardingCompleted,
    };
    await session.save();

    return NextResponse.json({
      message: "Login berhasil!",
      user: session.user,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat login" },
      { status: 500 }
    );
  }
}
