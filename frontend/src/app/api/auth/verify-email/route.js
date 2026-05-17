import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { emailVerificationTokens, users } from "@/lib/schema";
import { getSession } from "@/lib/auth";
import { hashEmailVerificationToken } from "@/lib/emailVerification";
import { eq } from "drizzle-orm";

export async function GET(request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(new URL("/verify-email?status=invalid", request.url));
  }

  try {
    const tokenHash = hashEmailVerificationToken(token);
    const [verificationToken] = await db
      .select()
      .from(emailVerificationTokens)
      .where(eq(emailVerificationTokens.tokenHash, tokenHash))
      .limit(1);

    if (!verificationToken) {
      return NextResponse.redirect(new URL("/verify-email?status=invalid", request.url));
    }

    if (verificationToken.expiresAt.getTime() < Date.now()) {
      await db
        .delete(emailVerificationTokens)
        .where(eq(emailVerificationTokens.id, verificationToken.id));

      return NextResponse.redirect(new URL("/verify-email?status=expired", request.url));
    }

    const [verifiedUser] = await db
      .update(users)
      .set({
        emailVerifiedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(users.id, verificationToken.userId))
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

    await db
      .delete(emailVerificationTokens)
      .where(eq(emailVerificationTokens.userId, verificationToken.userId));

    const session = await getSession();
    session.user = verifiedUser;
    await session.save();

    return NextResponse.redirect(new URL("/verify-email?status=success", request.url));
  } catch (error) {
    console.error("Verify email error:", error);
    return NextResponse.redirect(new URL("/verify-email?status=failed", request.url));
  }
}
