"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Coins,
  Crown,
  Flame,
  Gem,
  LockKeyhole,
  Medal,
  MessageSquare,
  Route,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import { useAuth } from "@/hooks/useAuth";

const productPillars = [
  {
    icon: Brain,
    title: "AI reads your signal",
    copy: "Tes minat, profil, hasil konsultasi, dan roadmap digabung untuk membaca arah karier user.",
  },
  {
    icon: Route,
    title: "Roadmap turns into quests",
    copy: "Rencana belajar tidak berhenti sebagai list. Ia berubah menjadi path, milestone, dan aksi harian.",
  },
  {
    icon: Trophy,
    title: "Progress feels visible",
    copy: "XP, coins, level, rank, dan leaderboard membuat progress belajar terasa nyata.",
  },
];

const careerSteps = [
  { title: "Career Fit", meta: "Done", state: "done", icon: CheckCircle2 },
  { title: "Core Skill", meta: "Done", state: "done", icon: Flame },
  { title: "Portfolio", meta: "Now", state: "active", icon: Target },
  { title: "Interview Lab", meta: "Locked", state: "locked", icon: LockKeyhole },
  { title: "Career League", meta: "Locked", state: "locked", icon: Crown },
];

const featureRows = [
  {
    icon: Target,
    title: "Tes minat berbasis AI",
    copy: "Pertanyaan dibuat adaptif dari konteks minat dan jawaban user.",
    status: "Ready",
  },
  {
    icon: Route,
    title: "Roadmap karier",
    copy: "Fase, skill, resource, certification, dan milestone bisa disimpan.",
    status: "Ready",
  },
  {
    icon: MessageSquare,
    title: "Konsultasi AI",
    copy: "User bisa tanya keputusan karier, jurusan, skill, atau roadmap.",
    status: "Ready",
  },
  {
    icon: Zap,
    title: "Gamification MVP",
    copy: "XP, level, coins, daily quest, course path, dan leaderboard aktif setelah daftar.",
    status: "MVP",
  },
];

const leaderboardRows = [
  {
    rank: 1,
    name: "Alya",
    focus: "Product Design",
    level: 14,
    xp: "8,420",
    badge: "Diamond",
    badgeClass: "hm-rank-diamond",
  },
  {
    rank: 2,
    name: "Raka",
    focus: "Data Analyst",
    level: 12,
    xp: "7,180",
    badge: "Platinum",
    badgeClass: "hm-rank-platinum",
  },
  {
    rank: 3,
    name: "Naya",
    focus: "Network Engineer",
    level: 10,
    xp: "6,440",
    badge: "Gold",
    badgeClass: "hm-rank-gold",
  },
  {
    rank: 4,
    name: "Mira",
    focus: "Creative Strategy",
    level: 8,
    xp: "4,980",
    badge: "Silver",
    badgeClass: "hm-rank-silver",
  },
  {
    rank: 5,
    name: "Dimas",
    focus: "Healthcare Ops",
    level: 7,
    xp: "3,860",
    badge: "Bronze",
    badgeClass: "hm-rank-bronze",
  },
];

export default function HomePage() {
  const { isLoggedIn } = useAuth();

  return (
    <main className="hm-page">
      <section className="hm-hero hm-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="hm-hero-copy"
        >
          <p className="hm-kicker">H-Mate Career Growth OS</p>
          <h1 className="hm-display mt-5 text-5xl leading-[0.94] md:text-7xl xl:text-8xl">
            Karier jadi quest harian.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--hm-muted)]">
            H-Mate membantu user menemukan arah karier, membuat roadmap, lalu
            menjaga progress lewat XP, daily quest, rank, dan konsultasi AI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={isLoggedIn ? "/dashboard" : "/register"}>
              <span className="hm-button px-5">
                {isLoggedIn ? "Buka dashboard" : "Mulai gratis"}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/tes-minat">
              <span className="hm-button-secondary px-5">
                Coba tes minat
                <Target className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="hm-hero-stats">
            <HeroStat value="AI" label="Career coach" />
            <HeroStat value="XP" label="Progress loop" />
            <HeroStat value="Rank" label="Career league" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="hm-hero-visual"
        >
          <ProductGameplayMock />
        </motion.div>
      </section>

      <section className="hm-container hm-section-tight">
        <div className="hm-section-heading">
          <p className="hm-kicker">Product direction</p>
          <h2 className="hm-display mt-3 text-4xl md:text-6xl">
            Bukan chatbot karier biasa.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
            H-Mate dibuat seperti product system: mulai dari discovery, masuk
            ke roadmap, lalu user dipandu untuk jalan setiap hari.
          </p>
        </div>

        <div className="hm-pillar-grid">
          {productPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.title}
                whileHover={{ y: -5 }}
                className="hm-feature-card"
              >
                <div className="hm-icon-tile">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="hm-display mt-7 text-2xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                  {pillar.copy}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="hm-container hm-section-tight">
        <div className="hm-system-panel">
          <div className="hm-system-copy">
            <p className="hm-kicker">Core system</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Semua fitur penting tersambung ke satu loop.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[var(--hm-muted)]">
              Gamification aktif untuk akun yang sudah daftar. Landing hanya
              memberi preview, dashboard menyimpan XP, quest, course path, dan
              leaderboard asli.
            </p>
          </div>

          <div className="hm-feature-list">
            {featureRows.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="hm-feature-row">
                  <div className="hm-feature-row-icon">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-black text-[var(--hm-text)]">
                        {feature.title}
                      </h3>
                      <span className="hm-status-pill">{feature.status}</span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-[var(--hm-muted)]">
                      {feature.copy}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hm-container hm-section-tight">
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="hm-kicker">Competitive rank</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Rank naik dari progress belajar nyata.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--hm-muted)]">
              Leaderboard memakai XP dari onboarding, tes, konsultasi, roadmap,
              dan quest. Jadi kompetisinya bukan siapa yang online paling lama,
              tapi siapa yang konsisten bergerak.
            </p>
          </div>

          <LeaderboardPanel />
        </div>
      </section>

      <section className="hm-container pb-16">
        <div className="hm-cta-panel">
          <div>
            <p className="hm-kicker">Ready for demo</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Mulai dari tes. Lanjutkan sebagai game plan.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
              Cocok untuk demo hackathon: user daftar, tes minat, buka
              dashboard, complete quest, generate roadmap, lalu konsultasi AI.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href={isLoggedIn ? "/dashboard" : "/register"}>
              <span className="hm-button w-full px-5">
                {isLoggedIn ? "Masuk dashboard" : "Daftar sekarang"}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/roadmap">
              <span className="hm-button-secondary w-full px-5">
                Generate roadmap
                <Route className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="hm-container pb-8">
        <div className="mb-8 flex items-center gap-3 text-sm font-semibold text-[var(--hm-muted)]">
          <ShieldCheck className="h-4 w-4 text-[var(--hm-accent)]" />
          Dibangun untuk keputusan karier yang nyata
        </div>
      </section>
      <TestimonialsSection />
      <Footer />
    </main>
  );
}

function HeroStat({ value, label }) {
  return (
    <div className="hm-hero-stat">
      <p className="hm-display text-2xl text-[var(--hm-accent)]">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-faint)]">
        {label}
      </p>
    </div>
  );
}

function ProductGameplayMock() {
  return (
    <div className="hm-product-stage">
      <div className="hm-float-card hm-float-rank">
        <span className="hm-rank-emblem hm-rank-diamond">
          <Gem className="h-4 w-4" />
        </span>
        <div>
          <p>Diamond Rank</p>
          <span>Career league preview</span>
        </div>
      </div>

      <div className="hm-float-card hm-float-xp">
        <Trophy className="h-5 w-5" />
        <span>+50 XP</span>
      </div>

      <div className="hm-float-card hm-float-ai">
        <div className="hm-ai-dot">AI</div>
        <p>Based on your Design path, next move: portfolio case study.</p>
      </div>

      <div className="hm-product-window">
        <div className="hm-browser-chrome">
          <div className="flex items-center gap-1.5">
            <span className="hm-browser-dot" />
            <span className="hm-browser-dot" />
            <span className="hm-browser-dot" />
          </div>
          <div className="hm-browser-url">h-mate.app/dashboard</div>
          <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
            Live product
          </span>
        </div>

        <div className="hm-product-screen">
          <div className="hm-app-topbar">
            <div className="flex min-w-0 items-center gap-3">
              <div className="hm-player-token">HM</div>
              <div className="min-w-0">
                <p className="hm-display truncate text-xl">
                  Level 7 - Career Builder
                </p>
                <p className="text-xs font-semibold text-[var(--hm-muted)]">
                  Personal career path
                </p>
              </div>
            </div>
            <div className="hm-topbar-stats">
              <div className="min-w-[150px]">
                <div className="mb-1 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
                  <span>1,520 XP</span>
                  <span>Level 8</span>
                </div>
                <div className="hm-stat-track h-2">
                  <span className="hm-stat-fill" style={{ width: "76%" }} />
                </div>
              </div>
              <span className="hm-game-chip hm-game-chip-warm">
                <Coins className="h-4 w-4" />
                420
              </span>
            </div>
          </div>

          <div className="hm-product-body">
            <div className="hm-career-map">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="hm-kicker">Career Quest Map</p>
                  <h3 className="hm-display mt-1 text-3xl">
                    Design Strategy Path
                  </h3>
                </div>
                <span className="hm-status-pill">Active</span>
              </div>
              <QuestMap />
            </div>

            <aside className="hm-daily-panel">
              <div className="flex items-center justify-between gap-3">
                <p className="hm-kicker">Daily Quest</p>
                <Flame className="h-5 w-5 text-[var(--hm-warning)]" />
              </div>
              <h3 className="hm-display mt-4 text-2xl">
                Complete 2 focused lessons
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                Di jalur karier yang user pilih.
              </p>
              <div className="mt-5 flex items-center justify-between text-xs font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
                <span>1 / 2 lessons</span>
                <span>50%</span>
              </div>
              <div className="hm-stat-track mt-2">
                <span className="hm-stat-fill" style={{ width: "50%" }} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-black">
                <span className="hm-reward-chip text-[var(--hm-accent)]">
                  <Trophy className="h-3.5 w-3.5" />
                  50 XP
                </span>
                <span className="hm-reward-chip text-[var(--hm-warning)]">
                  <Coins className="h-3.5 w-3.5" />
                  20 coins
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuestMap() {
  return (
    <div className="hm-map-lane">
      {careerSteps.map((step) => {
        const Icon = step.icon;

        return (
          <div key={step.title} className="hm-map-step">
            <div className={`hm-map-node hm-map-node-${step.state}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="hm-map-copy">
              <p>{step.title}</p>
              <span>{step.meta}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LeaderboardPanel() {
  return (
    <div className="hm-leaderboard-panel">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="hm-kicker">Career League</p>
          <h3 className="hm-display mt-2 text-3xl">Top growth this week</h3>
        </div>
        <span className="hm-status-pill">
          <Users className="h-3.5 w-3.5" />
          Demo league
        </span>
      </div>

      <div className="mb-2 hidden grid-cols-[70px_1.25fr_80px_120px_150px] gap-3 px-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-faint)] sm:grid">
        <span>Rank</span>
        <span>Name</span>
        <span>Level</span>
        <span>XP week</span>
        <span>Badge</span>
      </div>

      <div className="space-y-3">
        {leaderboardRows.map((row) => (
          <LeaderboardRow key={row.rank} row={row} />
        ))}
        <YourPositionRow />
      </div>
    </div>
  );
}

function LeaderboardRow({ row }) {
  const rankIcon =
    row.rank === 1 ? (
      <Crown className="h-4 w-4" />
    ) : row.rank <= 3 ? (
      <Medal className="h-4 w-4" />
    ) : (
      <Gem className="h-4 w-4" />
    );
  const isTopRank = row.rank === 1;

  return (
    <div
      className={`hm-leader-row grid gap-3 rounded-[var(--hm-radius-md)] border p-3 sm:grid-cols-[70px_1.25fr_80px_120px_150px] sm:items-center ${
        isTopRank
          ? "hm-leader-row-top py-4"
          : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)]"
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--hm-radius-sm)] border border-[var(--hm-border-strong)] bg-[var(--hm-surface-strong)] text-sm font-black text-[var(--hm-accent)]">
          #{row.rank}
        </div>
        {isTopRank && <Crown className="h-5 w-5 text-[var(--hm-warning)]" />}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] text-xs font-black text-[var(--hm-accent-2)]">
            {row.name.slice(0, 2).toUpperCase()}
          </span>
          <p className="font-black text-[var(--hm-text)]">{row.name}</p>
        </div>
        <p className="mt-1 text-xs text-[var(--hm-muted)]">{row.focus}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--hm-faint)] sm:hidden">
          Level
        </p>
        <p className="hm-display text-2xl">{row.level}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--hm-faint)] sm:hidden">
          XP week
        </p>
        <p className="text-sm font-black text-[var(--hm-accent)]">
          {row.xp} XP
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className={`hm-rank-emblem ${row.badgeClass}`}>{rankIcon}</span>
        <span className={`hm-rank-label ${row.badgeClass}`}>{row.badge}</span>
      </div>
    </div>
  );
}

function YourPositionRow() {
  return (
    <div className="grid gap-3 rounded-[var(--hm-radius-md)] border border-dashed border-[var(--hm-border-strong)] bg-[var(--hm-surface-muted)] p-3 opacity-90 sm:grid-cols-[70px_1.25fr_80px_120px_150px] sm:items-center">
      <div className="text-sm font-black text-[var(--hm-faint)]">#128</div>
      <div>
        <p className="font-black text-[var(--hm-text)]">Your position</p>
        <p className="mt-1 text-xs text-[var(--hm-muted)]">
          Daftar untuk mulai masuk Career League.
        </p>
      </div>
      <p className="hm-display text-xl text-[var(--hm-faint)]">2</p>
      <p className="text-sm font-black text-[var(--hm-muted)]">240 XP</p>
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-[var(--hm-faint)]">
        <BarChart3 className="h-4 w-4" />
        Placement
      </div>
    </div>
  );
}
