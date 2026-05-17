"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, LogIn, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { buttonPrimary, buttonSecondary, inputField } from "@/lib/uiStyles";

const authErrorMessages = {
  google_not_configured: "Google Login belum dikonfigurasi di server.",
  google_invalid_state: "Sesi Google tidak valid. Coba lagi.",
  google_unverified_email: "Email Google belum terverifikasi.",
  google_failed: "Google Login gagal. Coba lagi.",
};

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ identifier: "", password: "" });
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
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === "email_unverified" && data.email) {
          toast.error("Email belum diverifikasi");
          router.push(`/verify-email?email=${encodeURIComponent(data.email)}&reason=login`);
          return;
        }

        toast.error(data.error || "Login gagal");
        return;
      }

      window.dispatchEvent(
        new CustomEvent("authChange", { detail: { action: "login" } })
      );

      toast.success("Login berhasil");
      router.push(
        data.user?.onboardingCompleted ? "/dashboard" : "/onboarding"
      );
      router.refresh();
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
        className="hm-container grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1fr)_460px]"
      >
        <div className="hidden lg:block">
          <div className="hm-panel p-8 xl:p-10">
            <p className="hm-kicker">Secure access</p>
            <h1 className="hm-display mt-4 max-w-xl text-5xl leading-[0.98] xl:text-6xl">
              Masuk ke career operating system kamu.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[var(--hm-muted)]">
              Dashboard, roadmap, hasil tes, konsultasi AI, XP, quest, dan rank
              tetap sinkron di satu akun.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="hm-card p-4">
                <Sparkles className="mb-4 h-5 w-5 text-[var(--hm-accent)]" />
                <p className="text-sm font-black text-[var(--hm-text)]">
                  Career game hub
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                  Progress belajar terasa hidup, bukan cuma daftar tugas.
                </p>
              </div>
              <div className="hm-card p-4">
                <ShieldCheck className="mb-4 h-5 w-5 text-[var(--hm-accent-2)]" />
                <p className="text-sm font-black text-[var(--hm-text)]">
                  Verified access
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                  Email/password diverifikasi; Google pakai OAuth resmi.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hm-panel mx-auto w-full max-w-[460px] p-6 sm:p-7">
          <div className="mb-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]">
              <LogIn className="h-5 w-5 text-[var(--hm-accent)]" />
            </div>
            <p className="hm-kicker">Welcome back</p>
            <h2 className="hm-display mt-2 text-4xl">Login</h2>
            <p className="mt-3 text-sm text-[var(--hm-muted)]">
              Lanjutkan perjalanan karier yang sudah kamu mulai.
            </p>
          </div>

          <a href="/api/auth/google/start" className={`${buttonSecondary} w-full px-5 py-3`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] text-sm font-black">
              G
            </span>
            Login dengan Google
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
                Email atau username
              </span>
              <span className="relative block">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
                <input
                  type="text"
                  value={formData.identifier}
                  onChange={(event) =>
                    setFormData({ ...formData, identifier: event.target.value })
                  }
                  className={`${inputField} pl-11`}
                  placeholder="nama@email.com atau username"
                  required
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
                  placeholder="Masukkan password"
                  required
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
              {loading ? "Memproses..." : "Masuk ke Dashboard"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--hm-muted)]">
            Belum punya akun?{" "}
            <Link href="/register" className="font-bold text-[var(--hm-accent)]">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </motion.section>
    </main>
  );
}
