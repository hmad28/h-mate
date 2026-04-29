"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, LogIn, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { buttonPrimary, inputField } from "@/lib/uiStyles";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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
    } catch (error) {
      toast.error("Terjadi kesalahan, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="hm-page hm-page-lock flex items-center px-4 py-8">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="hm-container grid max-w-5xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="hidden flex-col justify-center gap-6 lg:flex">
          <div>
            <p className="hm-kicker">Secure access</p>
            <h1 className="hm-display mt-4 text-6xl leading-none">
              Masuk ke career operating system kamu.
            </h1>
          </div>
          <div className="hm-panel p-5">
            <p className="text-sm leading-6 text-[var(--hm-muted)]">
              Dashboard, roadmap, hasil tes, dan konsultasi tetap berada dalam
              satu akun H-Mate yang sama.
            </p>
          </div>
        </div>

        <div className="hm-panel p-6 sm:p-8">
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]">
              <LogIn className="h-5 w-5 text-[var(--hm-accent)]" />
            </div>
            <p className="hm-kicker">Welcome back</p>
            <h2 className="hm-display mt-3 text-4xl">Login</h2>
            <p className="mt-3 text-sm text-[var(--hm-muted)]">
              Lanjutkan perjalanan karier yang sudah kamu mulai.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="Masukkan username"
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
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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
