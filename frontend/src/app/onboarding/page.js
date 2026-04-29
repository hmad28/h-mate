"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { buttonPrimary } from "@/lib/uiStyles";

const careerOptions = [
  { title: "Software Developer", signal: "Build products and systems" },
  { title: "UI/UX Designer", signal: "Shape interfaces and user journeys" },
  { title: "Data Analyst", signal: "Turn messy data into decisions" },
  { title: "Digital Marketer", signal: "Grow audiences and campaigns" },
  { title: "Product Manager", signal: "Connect strategy, users, and delivery" },
  { title: "Cybersecurity", signal: "Protect systems and trust" },
  { title: "Entrepreneur", signal: "Create and validate new ventures" },
  { title: "Content Creator", signal: "Build influence through ideas" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchOnboardingStatus() {
      try {
        const response = await fetch("/api/onboarding");

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        const payload = await response.json();

        if (payload.data?.onboardingCompleted) {
          router.replace("/dashboard");
          return;
        }
      } catch (error) {
        toast.error("Gagal memuat onboarding");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchOnboardingStatus();

    return () => {
      isMounted = false;
    };
  }, [router]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedInterest) {
      toast.error("Pilih satu bidang karier dulu");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ careerInterest: selectedInterest }),
      });

      const payload = await response.json();

      if (!response.ok) {
        toast.error(payload.error || "Onboarding gagal disimpan");
        return;
      }

      window.dispatchEvent(
        new CustomEvent("authChange", { detail: { action: "login" } })
      );
      toast.success("Arah karier tersimpan");
      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error("Terjadi kesalahan, coba lagi");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="hm-page flex items-center justify-center px-4">
        <div className="hm-panel flex items-center gap-3 px-5 py-4 text-[var(--hm-accent)]">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="font-semibold">Menyiapkan onboarding</span>
        </div>
      </main>
    );
  }

  return (
    <main className="hm-page px-4 py-12">
      <section className="hm-container grid min-h-[calc(100vh-120px)] items-center gap-8 lg:grid-cols-[0.76fr_1.24fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl"
        >
          <p className="hm-kicker">Career direction</p>
          <h1 className="hm-display mt-4 text-5xl leading-none md:text-6xl">
            Pilih arah pertama. H-Mate akan menyesuaikan perjalananmu.
          </h1>
          <p className="mt-6 text-base leading-7 text-[var(--hm-muted)]">
            Ini bukan form administratif. Ini titik awal untuk rekomendasi
            course, roadmap, dan action yang lebih relevan.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="hm-panel p-5 sm:p-6"
        >
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--hm-border)] pb-5">
            <div>
              <p className="hm-kicker">Choose one focus</p>
              <h2 className="hm-display mt-2 text-3xl">Career field</h2>
            </div>
            <Sparkles className="h-6 w-6 text-[var(--hm-accent)]" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {careerOptions.map((option) => {
              const isSelected = selectedInterest === option.title;

              return (
                <button
                  key={option.title}
                  type="button"
                  onClick={() => setSelectedInterest(option.title)}
                  className={`group min-h-28 rounded-[var(--hm-radius-md)] border p-4 text-left ${
                    isSelected
                      ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.09)]"
                      : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)] hover:border-[rgba(111,143,0,0.24)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <BriefcaseBusiness
                      className={`h-5 w-5 ${
                        isSelected ? "text-[var(--hm-accent)]" : "text-[var(--hm-muted)]"
                      }`}
                    />
                    {isSelected && (
                      <CheckCircle2 className="h-5 w-5 text-[var(--hm-accent)]" />
                    )}
                  </div>
                  <h3 className="hm-display mt-5 text-xl">{option.title}</h3>
                  <p className="mt-2 text-sm leading-5 text-[var(--hm-muted)]">
                    {option.signal}
                  </p>
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={saving || !selectedInterest}
            className={`mt-6 w-full px-5 py-3 ${buttonPrimary} disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Menyimpan
              </>
            ) : (
              <>
                Lanjut ke Dashboard
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </motion.form>
      </section>
    </main>
  );
}
