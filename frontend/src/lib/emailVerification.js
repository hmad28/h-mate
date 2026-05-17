import { createHash, randomBytes } from "node:crypto";
import { db } from "@/lib/db";
import { emailVerificationTokens } from "@/lib/schema";
import { eq } from "drizzle-orm";

const TOKEN_TTL_HOURS = 24;
const RESEND_ENDPOINT = "https://api.resend.com/emails";

export function hashEmailVerificationToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getAppUrl(request) {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  return new URL(request.url).origin;
}

export async function createEmailVerificationToken(userId) {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashEmailVerificationToken(token);
  const expiresAt = new Date(Date.now() + TOKEN_TTL_HOURS * 60 * 60 * 1000);

  await db
    .delete(emailVerificationTokens)
    .where(eq(emailVerificationTokens.userId, userId));

  await db.insert(emailVerificationTokens).values({
    userId,
    tokenHash,
    expiresAt,
  });

  return token;
}

export async function sendVerificationEmail({ request, user, token }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    return {
      sent: false,
      provider: "resend",
      reason: "not_configured",
    };
  }

  const verificationUrl = `${getAppUrl(request)}/api/auth/verify-email?token=${encodeURIComponent(
    token
  )}`;
  const username = escapeHtml(user.username);

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [user.email],
      subject: "Verifikasi email H-Mate kamu",
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#11170f">
          <h1>Verifikasi akun H-Mate</h1>
          <p>Halo ${username}, klik tombol di bawah untuk mengaktifkan akun kamu.</p>
          <p>
            <a href="${verificationUrl}" style="display:inline-block;background:#d7ff3f;color:#11170f;padding:12px 18px;border-radius:8px;font-weight:700;text-decoration:none">
              Verifikasi Email
            </a>
          </p>
          <p>Link ini berlaku ${TOKEN_TTL_HOURS} jam.</p>
          <p>Kalau kamu tidak merasa daftar H-Mate, abaikan email ini.</p>
        </div>
      `,
      text: `Halo ${user.username}, verifikasi akun H-Mate kamu: ${verificationUrl}`,
    }),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    console.error("Resend verification email failed:", payload || response.statusText);
    return {
      sent: false,
      provider: "resend",
      reason: "send_failed",
    };
  }

  return {
    sent: true,
    provider: "resend",
  };
}

export async function sendVerificationForUser({ request, user }) {
  const token = await createEmailVerificationToken(user.id);
  return sendVerificationEmail({ request, user, token });
}
