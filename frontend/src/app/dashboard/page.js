"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardList,
  Flame,
  Gauge,
  LockKeyhole,
  LogOut,
  Map,
  MessageSquare,
  RefreshCw,
  Route,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AiRatingSection from "@/components/AiRatingSection";
import { buttonDanger, buttonPrimary, buttonSecondary } from "@/lib/uiStyles";

const quickActions = [
  {
    icon: ClipboardList,
    title: "Tes Minat",
    description: "Perbarui sinyal minat dan bakat.",
    href: "/tes-minat",
  },
  {
    icon: Route,
    title: "Roadmap",
    description: "Bangun artefak karier yang bisa dijalankan.",
    href: "/roadmap",
  },
  {
    icon: MessageSquare,
    title: "Konsultasi",
    description: "Tanya langkah berikutnya ke coach AI.",
    href: "/konsultasi",
  },
];

const plannedModules = [
  {
    icon: BookOpen,
    title: "Your Learning Path",
    milestone: "P1-M4",
    description:
      "Jalur belajar personal akan mengubah roadmap menjadi urutan skill, resource, dan checkpoint yang rapi.",
    items: ["Skill sequence", "Resource queue", "Milestone checkpoints"],
  },
  {
    icon: Flame,
    title: "Daily Quest",
    milestone: "P2-M5",
    description:
      "Ritual harian untuk menjaga momentum kecil: refleksi karier, latihan singkat, dan review progres.",
    items: ["Focus prompt", "Practice task", "Streak review"],
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [aiSummary, setAiSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(false);

  useEffect(() => {
    fetchUser();
    fetchProfile();
    fetchAiSummary();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/profile");
      if (response.ok) {
        const data = await response.json();
        setProfileData(data.data);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAiSummary = async () => {
    try {
      const response = await fetch("/api/profile/ai-summary");
      if (response.ok) {
        const data = await response.json();
        setAiSummary(data.data);
      }
    } catch (error) {
      console.error("Error fetching AI summary:", error);
    }
  };

  const generateAiSummary = async () => {
    setSummaryLoading(true);
    try {
      const response = await fetch("/api/profile/ai-summary", { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        setAiSummary(data.data);
        toast.success("AI summary diperbarui");
      } else {
        toast.error("Gagal generate AI summary");
      }
    } catch (error) {
      console.error("Error generating AI summary:", error);
      toast.error("Terjadi kesalahan");
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.dispatchEvent(
        new CustomEvent("authChange", { detail: { action: "logout" } })
      );
      toast.success("Logout berhasil");
      router.push("/login");
      router.refresh();
    } catch (error) {
      toast.error("Gagal logout");
    }
  };

  const profile = profileData?.profile;
  const roadmaps = profileData?.roadmaps || [];
  const latestTests = profileData?.latestTests || [];
  const recentActivities = profileData?.recentActivities || [];
  const careerMatches = Array.isArray(profile?.careerMatches)
    ? profile.careerMatches
    : [];
  const interests = Array.isArray(profile?.interests) ? profile.interests : [];
  const progress = profileData?.overallProgress || 0;
  const activeRoadmap = roadmaps[0]?.roadmap;

  if (loading) {
    return (
      <main className="hm-page flex items-center justify-center px-4">
        <div className="hm-panel flex items-center gap-3 px-5 py-4">
          <RefreshCw className="h-5 w-5 animate-spin text-[var(--hm-accent)]" />
          <span className="font-semibold">Memuat dashboard</span>
        </div>
      </main>
    );
  }

  return (
    <main className="hm-page">
      <section className="hm-container py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="hm-kicker">Command center</p>
            <h1 className="hm-display mt-3 text-4xl md:text-6xl">
              Halo, {user?.username || "Explorer"}
            </h1>
            <p className="mt-3 max-w-2xl text-[var(--hm-muted)]">
              Lihat progres, pilih aksi berikutnya, dan jaga momentum kariermu.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className={`inline-flex min-h-11 items-center justify-center gap-2 px-4 ${buttonDanger}`}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="hm-panel p-6"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="hm-kicker">Career focus</p>
                <h2 className="hm-display mt-3 text-4xl">
                  {interests[0] || careerMatches[0]?.title || "Belum dipilih"}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--hm-muted)]">
                  Fokus ini akan menjadi basis course, roadmap, dan konsultasi
                  di modul berikutnya.
                </p>
              </div>
              <div className="hm-card min-w-36 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                  Progress
                </p>
                <p className="hm-display mt-2 text-4xl text-[var(--hm-accent)]">
                  {progress}%
                </p>
              </div>
            </div>

            <div className="hm-progress mt-8 h-3">
              <span style={{ width: `${progress}%` }} />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Brain, label: "Tests", value: latestTests.length },
                { icon: Map, label: "Roadmaps", value: roadmaps.length },
                {
                  icon: CheckCircle2,
                  label: "Activities",
                  value: recentActivities.length,
                },
              ].map((stat) => (
                <div key={stat.label} className="hm-card p-4">
                  <stat.icon className="h-5 w-5 text-[var(--hm-accent-2)]" />
                  <p className="hm-display mt-4 text-2xl">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="hm-panel p-6"
          >
            <p className="hm-kicker">Next action</p>
            <h2 className="hm-display mt-3 text-3xl">
              {activeRoadmap ? "Continue your roadmap" : "Start with a signal"}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
              {activeRoadmap
                ? activeRoadmap.title
                : "Ambil tes minat atau buat roadmap pertama untuk membuka dashboard yang lebih personal."}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href={activeRoadmap ? `/roadmap/${activeRoadmap.id}` : "/tes-minat"}>
                <span className={`${buttonPrimary} w-full px-4`}>
                  <Zap className="h-4 w-4" />
                  {activeRoadmap ? "Buka Roadmap" : "Mulai Tes Minat"}
                </span>
              </Link>
              <Link href="/roadmap">
                <span className={`${buttonSecondary} w-full px-4`}>
                  <Route className="h-4 w-4" />
                  Generate Roadmap
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="hm-panel overflow-hidden p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="hm-kicker">XP & level</p>
                <h2 className="hm-display mt-2 text-3xl">Level indicator</h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-muted)]">
                <Gauge className="h-3.5 w-3.5" />
                P1-M3
              </span>
            </div>

            <div className="mt-6 rounded-[var(--hm-radius-lg)] border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                    Empty state
                  </p>
                  <p className="hm-display mt-2 text-4xl text-[var(--hm-accent)]">
                    0 XP
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.26)]">
                  <LockKeyhole className="h-6 w-6 text-[var(--hm-accent)]" />
                </div>
              </div>
              <div className="hm-progress mt-5 h-2">
                <span style={{ width: "0%" }} />
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--hm-muted)]">
                XP tracking belum aktif. Area ini disiapkan untuk level, badge,
                dan progres mingguan saat modul P1-M3 masuk.
              </p>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            {plannedModules.map((module) => (
              <PlannedModuleCard key={module.title} module={module} />
            ))}
          </section>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="hm-panel p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="hm-kicker">AI profile</p>
                <h2 className="hm-display mt-2 text-3xl">Career signal</h2>
              </div>
              <button
                type="button"
                onClick={generateAiSummary}
                disabled={summaryLoading}
                className={`${buttonSecondary} min-h-10 px-3 text-sm disabled:opacity-50`}
              >
                <RefreshCw
                  className={`h-4 w-4 ${summaryLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            </div>

            {aiSummary ? (
              <div className="mt-6 space-y-4">
                <p className="text-sm leading-6 text-[var(--hm-muted)]">
                  {aiSummary.overallSummary}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="hm-card p-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                      Personality
                    </p>
                    <p className="mt-2 font-bold">
                      {aiSummary.personality?.type || "Belum tersedia"}
                    </p>
                  </div>
                  <div className="hm-card p-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                      Alignment
                    </p>
                    <p className="mt-2 font-bold">
                      {aiSummary.careerAlignment?.score || "-"}%
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-[var(--hm-radius-md)] border border-dashed border-[var(--hm-border)] p-5">
                <p className="text-sm leading-6 text-[var(--hm-muted)]">
                  AI summary belum tersedia. Generate setelah kamu punya test,
                  roadmap, atau konsultasi yang cukup.
                </p>
              </div>
            )}
          </section>

          <section className="hm-panel p-6">
            <p className="hm-kicker">Core tools</p>
            <h2 className="hm-display mt-2 text-3xl">Choose the next move</h2>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {quickActions.map((action) => (
                <Link key={action.href} href={action.href}>
                  <motion.div whileHover={{ y: -3 }} className="hm-card h-full p-5">
                    <action.icon className="h-5 w-5 text-[var(--hm-accent)]" />
                    <h3 className="hm-display mt-8 text-xl">{action.title}</h3>
                    <p className="mt-2 text-sm leading-5 text-[var(--hm-muted)]">
                      {action.description}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <section className="hm-panel p-6">
            <p className="hm-kicker">Career matches</p>
            <div className="mt-5 space-y-3">
              {careerMatches.length > 0 ? (
                careerMatches.slice(0, 4).map((match, index) => (
                  <div key={`${match.title}-${index}`} className="hm-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{match.title}</h3>
                        <p className="mt-1 text-sm text-[var(--hm-muted)]">
                          {match.reason || "Direkomendasikan dari profil kamu."}
                        </p>
                      </div>
                      <span className="text-sm font-black text-[var(--hm-accent)]">
                        {match.match_percentage ?? "-"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState text="Belum ada career match. Mulai dari tes minat untuk mengisi area ini." />
              )}
            </div>
          </section>

          <section className="hm-panel p-6">
            <p className="hm-kicker">Recent activity</p>
            <div className="mt-5 space-y-3">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity) => (
                  <div key={`${activity.type}-${activity.id}`} className="hm-card flex items-center gap-3 p-4">
                    <CheckCircle2 className="h-5 w-5 text-[var(--hm-success)]" />
                    <div>
                      <p className="font-semibold">
                        {activity.title || activity.testType || activity.type}
                      </p>
                      <p className="text-xs text-[var(--hm-muted)]">
                        {new Date(activity.createdAt).toLocaleDateString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState text="Aktivitas akan muncul setelah kamu menyelesaikan test atau roadmap." />
              )}
            </div>
          </section>
        </div>

        {profile?.id && user?.id && (
          <AiRatingSection userId={user.id} profileId={profile.id} />
        )}
      </section>
    </main>
  );
}

function EmptyState({ text }) {
  return (
    <div className="hm-card flex items-start gap-3 p-5">
      <Award className="h-5 w-5 text-[var(--hm-accent)]" />
      <p className="text-sm leading-6 text-[var(--hm-muted)]">{text}</p>
    </div>
  );
}

function PlannedModuleCard({ module }) {
  const Icon = module.icon;

  return (
    <article className="hm-panel relative overflow-hidden p-6">
      <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[rgba(217,255,63,0.22)]" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)]">
          <Icon className="h-5 w-5 text-[var(--hm-accent-2)]" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-muted)]">
          <LockKeyhole className="h-3.5 w-3.5" />
          {module.milestone}
        </span>
      </div>
      <h3 className="hm-display relative mt-6 text-2xl">{module.title}</h3>
      <p className="relative mt-3 text-sm leading-6 text-[var(--hm-muted)]">
        {module.description}
      </p>
      <div className="relative mt-5 space-y-2">
        {module.items.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-[var(--hm-radius-sm)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] px-3 py-2 text-sm"
          >
            <span className="font-semibold text-[var(--hm-text)]">{item}</span>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-faint)]">
              Locked
            </span>
          </div>
        ))}
      </div>
      <div className="relative mt-5 inline-flex items-center gap-2 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.13)] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-accent)]">
        Coming soon
      </div>
    </article>
  );
}
