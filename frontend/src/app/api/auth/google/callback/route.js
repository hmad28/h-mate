import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { getSession } from "@/lib/auth";
import { eq, or } from "drizzle-orm";

function getRedirectUri(request) {
  return (
    process.env.GOOGLE_REDIRECT_URI ||
    `${new URL(request.url).origin}/api/auth/google/callback`
  );
}

function normalizeUsername(value) {
  return String(value || "user")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 32);
}

async function getAvailableUsername(email, name) {
  const emailBase = email.split("@")[0];
  const base = normalizeUsername(name || emailBase) || "user";

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const candidate = attempt === 0 ? base : `${base}${attempt + 1}`;
    const [existing] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, candidate))
      .limit(1);

    if (!existing) {
      return candidate;
    }
  }

  return `${base}${Date.now().toString(36).slice(-6)}`;
}

async function exchangeCodeForToken(request, code) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: getRedirectUri(request),
      grant_type: "authorization_code",
    }),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error_description || "Google token exchange failed");
  }

  return payload;
}

async function getGoogleProfile(accessToken) {
  const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const profile = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(profile?.error_description || "Google profile request failed");
  }

  return profile;
}

export async function GET(request) {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return NextResponse.redirect(
        new URL("/login?auth_error=google_not_configured", request.url)
      );
    }

    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const session = await getSession();

    if (!code || !state || state !== session.googleOAuthState) {
      return NextResponse.redirect(
        new URL("/login?auth_error=google_invalid_state", request.url)
      );
    }

    delete session.googleOAuthState;

    const token = await exchangeCodeForToken(request, code);
    const googleProfile = await getGoogleProfile(token.access_token);
    const email = String(googleProfile.email || "").toLowerCase();

    if (!email || googleProfile.email_verified === false) {
      return NextResponse.redirect(
        new URL("/login?auth_error=google_unverified_email", request.url)
      );
    }

    const [existingUser] = await db
      .select()
      .from(users)
      .where(or(eq(users.googleId, googleProfile.sub), eq(users.email, email)))
      .limit(1);

    let user = existingUser;

    if (user) {
      const [updatedUser] = await db
        .update(users)
        .set({
          googleId: googleProfile.sub,
          authProvider: "google",
          avatarUrl: googleProfile.picture || user.avatarUrl,
          emailVerifiedAt: user.emailVerifiedAt || new Date(),
          updatedAt: new Date(),
        })
        .where(eq(users.id, user.id))
        .returning();
      user = updatedUser;
    } else {
      const username = await getAvailableUsername(
        email,
        googleProfile.name || googleProfile.given_name
      );
      const [createdUser] = await db
        .insert(users)
        .values({
          email,
          username,
          password: null,
          authProvider: "google",
          googleId: googleProfile.sub,
          avatarUrl: googleProfile.picture || null,
          emailVerifiedAt: new Date(),
          isAdmin: false,
        })
        .returning();
      user = createdUser;
    }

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

    return NextResponse.redirect(
      new URL(user.onboardingCompleted ? "/dashboard" : "/onboarding", request.url)
    );
  } catch (error) {
    console.error("Google auth callback error:", error);
    return NextResponse.redirect(
      new URL("/login?auth_error=google_failed", request.url)
    );
  }
}
