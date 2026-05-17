import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import { buttonPrimary, buttonSecondary } from "@/lib/uiStyles";
import ResendVerificationForm from "./ResendVerificationForm";

const copyByStatus = {
  success: {
    icon: CheckCircle2,
    kicker: "Email verified",
    title: "Email kamu sudah aktif.",
    body: "Akun H-Mate siap dipakai. Lanjutkan onboarding untuk membuka dashboard karier.",
    tone: "success",
  },
  expired: {
    icon: AlertTriangle,
    kicker: "Link expired",
    title: "Link verifikasi sudah kedaluwarsa.",
    body: "Kirim ulang link verifikasi ke email kamu, lalu buka link terbaru dari inbox.",
    tone: "warning",
  },
  invalid: {
    icon: AlertTriangle,
    kicker: "Invalid link",
    title: "Link verifikasi tidak valid.",
    body: "Pastikan link yang kamu buka lengkap, atau kirim ulang link verifikasi.",
    tone: "warning",
  },
  failed: {
    icon: AlertTriangle,
    kicker: "Verification failed",
    title: "Verifikasi belum berhasil.",
    body: "Ada gangguan saat mengaktifkan akun. Coba kirim ulang link verifikasi.",
    tone: "warning",
  },
};

export default async function VerifyEmailPage({ searchParams }) {
  const params = await searchParams;
  const status = params?.status;
  const email = params?.email || "";
  const sent = params?.sent === "1";
  const delivery = params?.delivery;
  const reason = params?.reason;
  const state =
    copyByStatus[status] ||
    (sent
      ? {
          icon: MailCheck,
          kicker: "Check your inbox",
          title: "Cek email untuk verifikasi akun.",
          body: "Kami mengirim link aktivasi. Setelah diklik, kamu akan otomatis masuk ke H-Mate.",
          tone: "default",
        }
      : {
          icon: ShieldCheck,
          kicker: "Verify email",
          title: "Verifikasi email akun kamu.",
          body:
            reason === "login"
              ? "Akun sudah ada, tapi email belum diverifikasi. Kirim ulang link jika belum menemukan emailnya."
              : "Masukkan email untuk menerima link aktivasi baru.",
          tone: "default",
        });

  const Icon = state.icon;
  const providerProblem =
    delivery === "not_configured" || delivery === "send_failed";

  return (
    <main className="hm-page hm-page-lock flex items-center px-4 py-10">
      <section className="hm-container grid max-w-5xl items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hm-panel p-7 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.1)]">
            <Icon className="h-6 w-6 text-[var(--hm-accent)]" />
          </div>
          <p className="hm-kicker mt-6">{state.kicker}</p>
          <h1 className="hm-display mt-3 text-4xl leading-tight sm:text-5xl">
            {state.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--hm-muted)]">
            {state.body}
          </p>

          {providerProblem && (
            <div className="mt-5 rounded-[var(--hm-radius-md)] border border-[rgba(155,106,0,0.28)] bg-[rgba(255,209,102,0.12)] p-4 text-sm leading-6 text-[var(--hm-muted)]">
              Email belum bisa terkirim karena Resend belum dikonfigurasi penuh.
              Isi <code className="font-bold text-[var(--hm-text)]">RESEND_API_KEY</code>{" "}
              dan <code className="font-bold text-[var(--hm-text)]">EMAIL_FROM</code>{" "}
              di server.
            </div>
          )}

          {status === "success" ? (
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/onboarding" className={`${buttonPrimary} px-5 py-3`}>
                Lanjut onboarding
              </Link>
              <Link href="/dashboard" className={`${buttonSecondary} px-5 py-3`}>
                Buka dashboard
              </Link>
            </div>
          ) : (
            <ResendVerificationForm initialEmail={email} />
          )}
        </div>

        <aside className="hm-panel p-7 sm:p-9">
          <p className="hm-kicker">Provider</p>
          <h2 className="hm-display mt-3 text-3xl">Resend email delivery</h2>
          <div className="mt-6 grid gap-3">
            {[
              ["24 jam", "Masa aktif link verifikasi."],
              ["Google OAuth", "Email Google terverifikasi otomatis."],
              ["No age data", "Register publik tidak meminta umur."],
            ].map(([title, body]) => (
              <div
                key={title}
                className="rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-4"
              >
                <p className="text-lg font-black text-[var(--hm-text)]">
                  {title}
                </p>
                <p className="mt-1 text-sm leading-6 text-[var(--hm-muted)]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
