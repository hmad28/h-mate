import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

function getRedirectUri(request) {
  return (
    process.env.GOOGLE_REDIRECT_URI ||
    `${new URL(request.url).origin}/api/auth/google/callback`
  );
}

export async function GET(request) {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    return NextResponse.redirect(
      new URL("/login?auth_error=google_not_configured", request.url)
    );
  }

  const session = await getSession();
  const state = crypto.randomUUID();
  session.googleOAuthState = state;
  await session.save();

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", getRedirectUri(request));
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  return NextResponse.redirect(authUrl);
}
