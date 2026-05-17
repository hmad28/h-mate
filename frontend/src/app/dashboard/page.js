"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Award,
  Brain,
  CheckCircle2,
  ClipboardList,
  Coins,
  Flame,
  LogOut,
  Map,
  MessageSquare,
  RefreshCw,
  Route,
  Trophy,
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

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [aiSummary, setAiSummary] = useState(null);
  const [gamification, setGamification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [questLoading, setQuestLoading] = useState(false);

  useEffect(() => {
    fetchUser();
    fetchProfile();
    fetchAiSummary();
    fetchGamification();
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

  const fetchGamification = async () => {
    try {
      const response = await fetch("/api/gamification/summary");
      if (response.ok) {
        const data = await response.json();
        setGamification(data.data);
      }
    } catch (error) {
      console.error("Error fetching gamification:", error);
    }
  };

  const completeQuestStep = async () => {
    setQuestLoading(true);
    try {
      const response = await fetch("/api/gamification/quest/progress", {
        method: "POST",
      });

      if (response.ok) {
        const data = await response.json();
        setGamification(data.data);
        const completed = data.data?.questResult?.quest?.completed;
        toast.success(
          completed
            ? "Quest complete! +50 XP +20 coins"
            : "Lesson progress ditambah"
        );
      } else {
        toast.error("Gagal update quest");
      }
    } catch (error) {
      console.error("Error completing quest:", error);
      toast.error("Terjadi kesalahan");
    } finally {
      setQuestLoading(false);
    }
  };

  const generateAiSummary = async () => {
    setSummaryLoading(true);
    try {
      const response = await fetch("/api/profile/ai-summary", {
        method: "POST",
      });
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
    } catch {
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
  const gameProfile = gamification?.profile;
  const dailyQuest = gamification?.quest;
  const course = gamification?.course;
  const leaderboard = gamification?.leaderboard || [];
  const pathNodes = Array.isArray(course?.path) ? course.path : [];
  const focusLabel = interests[0] || careerMatches[0]?.title || "Career Builder";
  const levelProgress = gameProfile?.progressPercentage || 0;
  const questProgress = dailyQuest?.progressPercentage || 0;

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
      <section className="hm-container py-8 md:py-10">
        <div className="hm-dashboard-hero">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="hm-dashboard-intro"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="hm-kicker">Career command deck</p>
                <h1 className="hm-display mt-3 text-4xl md:text-6xl">
                  Halo, {user?.username || "Explorer"}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
                  Fokus hari ini: lanjutkan path, ambil quest, dan simpan
                  momentum kariermu.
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

            <div className="hm-dashboard-focus">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-faint)]">
                  Active path
                </p>
                <h2 className="hm-display mt-2 text-3xl">{focusLabel}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                  Path ini dipakai untuk course, roadmap, dan konsultasi AI.
                </p>
              </div>
              <div className="hm-dashboard-progress">
                <div className="flex items-center justify-between text-xs font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
                  <span>Overall progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="hm-progress mt-3 h-3">
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <GameStat icon={Brain} label="Tests" value={latestTests.length} />
              <GameStat icon={Map} label="Roadmaps" value={roadmaps.length} />
              <GameStat
                icon={CheckCircle2}
                label="Activities"
                value={recentActivities.length}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="hm-player-card"
          >
            <div
              className="hm-dashboard-ring"
              style={{ "--xp": `${levelProgress}%` }}
            >
              <div className="hm-dashboard-ring-core">
                <span>Level</span>
                <strong>{gameProfile?.level || 1}</strong>
              </div>
            </div>
            <div className="mt-5 text-center">
              <p className="hm-display text-3xl">{gameProfile?.xp || 0} XP</p>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.14em] text-[var(--hm-accent)]">
                {gameProfile?.rank || "Bronze"} Rank
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <MiniStat
                icon={Coins}
                label="Coins"
                value={gameProfile?.coins || 0}
                warm
              />
              <MiniStat
                icon={Flame}
                label="Streak"
                value={gameProfile?.streak || 0}
                warm
              />
            </div>
            <div className="mt-5 flex items-center justify-between text-xs font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
              <span>{gameProfile?.progressXp || 0} / 500 XP</span>
              <span>Level {gameProfile?.nextLevel || 2}</span>
            </div>
            <div className="hm-progress mt-2 h-3">
              <span style={{ width: `${levelProgress}%` }} />
            </div>
          </motion.div>
        </div>

        <section className="hm-game-hub mt-5">
          <div className="hm-game-hub-head">
            <div>
              <p className="hm-kicker">Career game hub</p>
              <h2 className="hm-display mt-2 text-4xl md:text-5xl">
                Jalankan misi hari ini.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
                XP, coins, quest harian, course path, dan leaderboard tersimpan
                di akun kamu.
              </p>
            </div>
            <div className="hm-next-action">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-faint)]">
                Next action
              </p>
              <p className="mt-2 text-sm font-black text-[var(--hm-text)]">
                {activeRoadmap ? activeRoadmap.title : "Start with a signal"}
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col">
                <Link
                  href={activeRoadmap ? `/roadmap/${activeRoadmap.id}` : "/tes-minat"}
                >
                  <span className={`${buttonPrimary} w-full px-4 text-sm`}>
                    <Zap className="h-4 w-4" />
                    {activeRoadmap ? "Buka Roadmap" : "Mulai Tes Minat"}
                  </span>
                </Link>
                <Link href="/roadmap">
                  <span className={`${buttonSecondary} w-full px-4 text-sm`}>
                    <Route className="h-4 w-4" />
                    Generate Roadmap
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="hm-game-grid">
            <div className="hm-quest-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="hm-kicker">Daily Quest</p>
                  <h3 className="hm-display mt-2 text-2xl">
                    {dailyQuest?.title || "Complete 2 focused lessons"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                    Selesaikan lesson di jalur karier pilihanmu.
                  </p>
                </div>
                <Flame className="h-6 w-6 text-[var(--hm-warning)]" />
              </div>
              <div className="mt-5 flex items-center justify-between text-xs font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
                <span>
                  {dailyQuest?.progress || 0} / {dailyQuest?.target || 2} lessons
                </span>
                <span>{questProgress}%</span>
              </div>
              <div className="hm-progress mt-2 h-3">
                <span style={{ width: `${questProgress}%` }} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="hm-reward-chip text-[var(--hm-accent)]">
                  <Trophy className="h-3.5 w-3.5" />
                  {dailyQuest?.rewardXp || 50} XP
                </span>
                <span className="hm-reward-chip text-[var(--hm-warning)]">
                  <Coins className="h-3.5 w-3.5" />
                  {dailyQuest?.rewardCoins || 20} coins
                </span>
              </div>
              <button
                type="button"
                onClick={completeQuestStep}
                disabled={questLoading || dailyQuest?.completed}
                className={`${buttonPrimary} mt-5 w-full px-4 disabled:cursor-not-allowed disabled:opacity-55`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {dailyQuest?.completed
                  ? "Quest Complete"
                  : questLoading
                    ? "Updating"
                    : "Complete Lesson"}
              </button>
            </div>

            <div className="hm-path-card">
              <p className="hm-kicker">Your Learning Path</p>
              <h3 className="hm-display mt-2 text-2xl">
                {course?.trackTitle || "Career Builder"}
              </h3>
              <div className="hm-dashboard-path mt-5">
                {pathNodes.length > 0 ? (
                  pathNodes.map((node, index) => (
                    <div key={`${node.title}-${index}`} className="hm-dashboard-path-step">
                      <span
                        className={`hm-dashboard-path-node ${
                          node.status === "done"
                            ? "hm-dashboard-path-node-done"
                            : node.status === "active"
                              ? "hm-dashboard-path-node-active"
                              : "hm-dashboard-path-node-locked"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-black text-[var(--hm-text)]">
                          {node.title}
                        </p>
                        <p className="text-xs leading-5 text-[var(--hm-muted)]">
                          {node.description}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <EmptyState text="Course path akan muncul setelah profil gamification siap." />
                )}
              </div>
            </div>

            <div className="hm-league-card">
              <p className="hm-kicker">Career League</p>
              <h3 className="hm-display mt-2 text-2xl">Leaderboard</h3>
              <div className="mt-5 space-y-3">
                {leaderboard.length > 0 ? (
                  leaderboard.map((row, index) => (
                    <div
                      key={`${row.username}-${index}`}
                      className="hm-dashboard-leader-row"
                    >
                      <div>
                        <p className="font-black">
                          #{index + 1} {row.username}
                        </p>
                        <p className="text-xs text-[var(--hm-muted)]">
                          Level {row.level} - {row.rank}
                        </p>
                      </div>
                      <p className="text-sm font-black text-[var(--hm-accent)]">
                        {row.xp} XP
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyState text="Leaderboard akan terisi setelah user mulai mendapat XP." />
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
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

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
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
                        {match.match_percentage ?? "-"}%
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
                  <div
                    key={`${activity.type}-${activity.id}`}
                    className="hm-card flex items-center gap-3 p-4"
                  >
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

function GameStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] p-4">
      <Icon className="h-4 w-4 text-[var(--hm-accent-2)]" />
      <p className="hm-display mt-3 text-2xl">{value}</p>
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
        {label}
      </p>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value, warm = false }) {
  return (
    <div className="hm-mini-stat">
      <Icon className={`h-4 w-4 ${warm ? "text-[var(--hm-warning)]" : "text-[var(--hm-accent)]"}`} />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
