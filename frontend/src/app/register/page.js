"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { buttonPrimary, buttonSecondary, inputField } from "@/lib/uiStyles";

const authErrorMessages = {
  google_not_configured: "Google Login belum dikonfigurasi di server.",
  google_invalid_state: "Sesi Google tidak valid. Coba lagi.",
  google_unverified_email: "Email Google belum terverifikasi.",
  google_failed: "Google Login gagal. Coba lagi.",
};

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get("auth_error");
    if (authErrorMessages[authError]) {
      toast.error(authErrorMessages[authError]);
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Registrasi gagal");
        return;
      }

      const params = new URLSearchParams({
        sent: "1",
        email: formData.email.trim().toLowerCase(),
      });

      if (data.emailDelivery?.reason) {
        params.set("delivery", data.emailDelivery.reason);
      }

      toast.success("Akun dibuat. Cek email untuk verifikasi.");
      router.push(`/verify-email?${params.toString()}`);
    } catch {
      toast.error("Terjadi kesalahan, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="hm-page hm-page-lock flex items-center px-4 py-10">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="hm-container grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1fr)_480px]"
      >
        <div className="hidden lg:block">
          <div className="hm-panel p-8 xl:p-10">
            <p className="hm-kicker">Start intentional</p>
            <h1 className="hm-display mt-4 max-w-xl text-5xl leading-[0.98] xl:text-6xl">
              Masuk ke H-Mate tanpa data umur.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[var(--hm-muted)]">
              Daftar pakai email atau Google. Setelah email aktif, kamu bisa
              lanjut onboarding, tes minat, roadmap, dan dashboard game karier.
            </p>

            <div className="mt-8 grid gap-3">
              {[
                ["Email verification", "Akun email/password wajib aktivasi inbox."],
                ["Google login", "OAuth siap dipakai ketika env Google sudah diisi."],
                ["Privacy-first", "Tidak menanyakan umur untuk daftar akun umum."],
              ].map(([title, body]) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-4"
                >
                  <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(217,255,63,0.18)] text-[var(--hm-accent)]">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-black text-[var(--hm-text)]">
                      {title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[var(--hm-muted)]">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[var(--hm-radius-lg)] border border-[var(--hm-border-strong)] bg-[linear-gradient(135deg,rgba(217,255,63,0.16),transparent_48%),var(--hm-surface-strong)] p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[var(--hm-accent)]" />
                <p className="text-sm font-black uppercase tracking-[0.12em] text-[var(--hm-accent)]">
                  Production auth
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                Email provider: Resend. Link verifikasi aktif 24 jam.
              </p>
            </div>
          </div>
        </div>

        <div className="hm-panel mx-auto w-full max-w-[480px] p-6 sm:p-7">
          <div className="mb-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]">
              <UserPlus className="h-5 w-5 text-[var(--hm-accent)]" />
            </div>
            <p className="hm-kicker">Create account</p>
            <h2 className="hm-display mt-2 text-4xl">Daftar</h2>
            <p className="mt-3 text-sm text-[var(--hm-muted)]">
              Cukup email, username, dan password. Privasi dijaga.
            </p>
          </div>

          <a href="/api/auth/google/start" className={`${buttonSecondary} w-full px-5 py-3`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] text-sm font-black">
              G
            </span>
            Daftar dengan Google
          </a>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--hm-border)]" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hm-faint)]">
              atau
            </span>
            <span className="h-px flex-1 bg-[var(--hm-border)]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[var(--hm-muted)]">
                Email
              </span>
              <span className="relative block">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  className={`${inputField} pl-11`}
                  placeholder="nama@email.com"
                  required
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[var(--hm-muted)]">
                Username
              </span>
              <span className="relative block">
                <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(event) =>
                    setFormData({ ...formData, username: event.target.value })
                  }
                  className={`${inputField} pl-11`}
                  placeholder="Pilih username"
                  required
                  minLength={3}
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[var(--hm-muted)]">
                Password
              </span>
              <span className="relative block">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(event) =>
                    setFormData({ ...formData, password: event.target.value })
                  }
                  className={`${inputField} pl-11 pr-12`}
                  placeholder="Minimal 6 karakter"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--hm-muted)] hover:text-[var(--hm-text)]"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-5 py-3 ${buttonPrimary} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {loading ? "Membuat akun..." : "Buat Akun"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--hm-muted)]">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-bold text-[var(--hm-accent)]">
              Login
            </Link>
          </p>
        </div>
      </motion.section>
    </main>
  );
}
