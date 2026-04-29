"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Eye, EyeOff, Lock, User, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { buttonPrimary, inputField } from "@/lib/uiStyles";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    age: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (formData.age < 13 || formData.age > 100) {
      toast.error("Umur harus antara 13-100 tahun");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          age: parseInt(formData.age),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Registrasi gagal");
        return;
      }

      window.dispatchEvent(
        new CustomEvent("authChange", { detail: { action: "login" } })
      );

      toast.success("Registrasi berhasil");
      router.push("/onboarding");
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
            <p className="hm-kicker">Start intentional</p>
            <h1 className="hm-display mt-4 text-6xl leading-none">
              Buat akun, lalu pilih arah karier pertamamu.
            </h1>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["Interest", "Roadmap", "Coach"].map((item) => (
              <div key={item} className="hm-card p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-accent)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hm-panel p-6 sm:p-8">
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]">
              <UserPlus className="h-5 w-5 text-[var(--hm-accent)]" />
            </div>
            <p className="hm-kicker">Create account</p>
            <h2 className="hm-display mt-3 text-4xl">Daftar</h2>
            <p className="mt-3 text-sm text-[var(--hm-muted)]">
              Akun ini akan menyimpan tes, roadmap, progress, dan konsultasi.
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
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[var(--hm-muted)]">
                Umur
              </span>
              <span className="relative block">
                <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
                <input
                  type="number"
                  value={formData.age}
                  onChange={(event) =>
                    setFormData({ ...formData, age: event.target.value })
                  }
                  className={`${inputField} pl-11`}
                  placeholder="Masukkan umur"
                  required
                  min={13}
                  max={100}
                />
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
