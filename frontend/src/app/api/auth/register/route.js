import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { hashPassword } from "@/lib/auth";
import { sendVerificationForUser } from "@/lib/emailVerification";
import { eq, or } from "drizzle-orm";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const { email, username, password } = await request.json();
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const normalizedUsername = String(username || "").trim().toLowerCase();

    if (!normalizedEmail || !normalizedUsername || !password) {
      return NextResponse.json(
        { error: "Email, username, dan password harus diisi" },
        { status: 400 }
      );
    }

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { error: "Format email tidak valid" },
        { status: 400 }
      );
    }

    if (normalizedUsername.length < 3) {
      return NextResponse.json(
        { error: "Username minimal 3 karakter" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter" },
        { status: 400 }
      );
    }

    const [existingUser] = await db
      .select()
      .from(users)
      .where(
        or(eq(users.username, normalizedUsername), eq(users.email, normalizedEmail))
      )
      .limit(1);

    if (existingUser?.username === normalizedUsername) {
      return NextResponse.json(
        { error: "Username sudah digunakan" },
        { status: 409 }
      );
    }

    if (existingUser?.email === normalizedEmail) {
      return NextResponse.json(
        { error: "Email sudah digunakan" },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const [newUser] = await db
      .insert(users)
      .values({
        email: normalizedEmail,
        username: normalizedUsername,
        password: hashedPassword,
        authProvider: "password",
        isAdmin: false,
      })
      .returning({
        id: users.id,
        email: users.email,
        username: users.username,
        authProvider: users.authProvider,
        avatarUrl: users.avatarUrl,
        emailVerifiedAt: users.emailVerifiedAt,
        isAdmin: users.isAdmin,
        onboardingCompleted: users.onboardingCompleted,
      });

    const emailDelivery = await sendVerificationForUser({
      request,
      user: newUser,
    });

    return NextResponse.json(
      {
        message: emailDelivery.sent
          ? "Registrasi berhasil. Cek email untuk verifikasi akun."
          : "Registrasi berhasil, tapi email verifikasi belum terkirim.",
        user: newUser,
        requiresEmailVerification: true,
        emailDelivery,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat registrasi" },
      { status: 500 }
    );
  }
}
