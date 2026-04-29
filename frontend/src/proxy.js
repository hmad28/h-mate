import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";

const sessionOptions = {
  password: process.env.SESSION_SECRET,
  cookieName: "auth_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
  },
};

export async function proxy(request) {
  const session = await getIronSession(request.cookies, sessionOptions);
  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  const isOnboardingPage = pathname.startsWith("/onboarding");
  const isProtectedPage = pathname.startsWith("/dashboard");
  const hasCompletedOnboarding = session.user?.onboardingCompleted === true;

  // Redirect authenticated users away from auth pages
  if (isAuthPage && session.user) {
    return NextResponse.redirect(
      new URL(
        hasCompletedOnboarding ? "/dashboard" : "/onboarding",
        request.url
      )
    );
  }

  // Redirect unauthenticated users to login
  if ((isProtectedPage || isOnboardingPage) && !session.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Require onboarding before protected app surfaces
  if (isProtectedPage && session.user && !hasCompletedOnboarding) {
    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  if (isOnboardingPage && session.user && hasCompletedOnboarding) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding",
    "/onboarding/:path*",
    "/login",
    "/register",
  ],
};
