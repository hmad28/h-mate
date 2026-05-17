"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { buttonSecondary, inputField } from "@/lib/uiStyles";

export default function ResendVerificationForm({ initialEmail = "" }) {
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Gagal mengirim ulang verifikasi");
        return;
      }

      if (data.emailDelivery?.reason === "not_configured") {
        toast.error("Resend belum dikonfigurasi di server");
        return;
      }

      toast.success(data.message || "Link verifikasi dikirim");
    } catch {
      toast.error("Terjadi kesalahan, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
      <label className="relative block">
        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hm-faint)]" />
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={`${inputField} pl-11`}
          placeholder="nama@email.com"
          required
        />
      </label>
      <button
        type="submit"
        disabled={loading}
        className={`${buttonSecondary} px-5 py-3 disabled:cursor-not-allowed disabled:opacity-50`}
      >
        {loading ? "Mengirim..." : "Kirim ulang"}
      </button>
    </form>
  );
}
