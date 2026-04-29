"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Coins,
  Compass,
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
} from "lucide-react";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import { useAuth } from "@/hooks/useAuth";

const productPillars = [
  {
    icon: Target,
    title: "Career clarity",
    copy: "Tes minat dan profil AI membantu user menemukan arah karier yang lebih tajam.",
  },
  {
    icon: Route,
    title: "Roadmap execution",
    copy: "Roadmap dibuat sebagai artefak kerja: fase, skill, milestones, dan next action.",
  },
  {
    icon: MessageSquare,
    title: "Guided coaching",
    copy: "Konsultasi AI menjaga user tetap bisa bertanya saat keputusan karier terasa kabur.",
  },
];

const gamifiedModules = [
  {
    icon: Trophy,
    title: "XP & Level",
    milestone: "P1-M3",
    description: "Progress karier jadi level, streak, dan badge yang kebaca.",
  },
  {
    icon: BookOpen,
    title: "Learning Path",
    milestone: "P1-M4",
    description: "Roadmap berubah jadi jalur belajar personal yang bertahap.",
  },
  {
    icon: Flame,
    title: "Daily Quest",
    milestone: "P2-M5",
    description: "Quest harian kecil untuk menjaga momentum tetap jalan.",
  },
];

const leaderboardRows = [
  {
    rank: 1,
    name: "Alya",
    focus: "Product Design",
    level: 14,
    xp: "8,420 XP",
    badge: "Diamond",
    badgeClass: "hm-rank-diamond",
  },
  {
    rank: 2,
    name: "Raka",
    focus: "Data Analyst",
    level: 12,
    xp: "7,180 XP",
    badge: "Platinum",
    badgeClass: "hm-rank-platinum",
  },
  {
    rank: 3,
    name: "Naya",
    focus: "Network Engineering",
    level: 10,
    xp: "6,440 XP",
    badge: "Gold",
    badgeClass: "hm-rank-gold",
  },
  {
    rank: 4,
    name: "Dimas",
    focus: "Cybersecurity",
    level: 8,
    xp: "4,980 XP",
    badge: "Silver",
    badgeClass: "hm-rank-silver",
  },
  {
    rank: 5,
    name: "Mira",
    focus: "UI Research",
    level: 7,
    xp: "3,860 XP",
    badge: "Bronze",
    badgeClass: "hm-rank-bronze",
  },
];

export default function HomePage() {
  const { isLoggedIn } = useAuth();

  return (
    <main className="hm-page">
      <section className="hm-container grid min-h-[calc(100vh-72px)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="hm-kicker mb-5">H-Mate Career OS</p>
          <h1 className="hm-display text-5xl leading-[0.95] md:text-7xl">
            Bangun arah karier yang bisa dijalankan, bukan cuma dipikirkan.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--hm-muted)]">
            H-Mate menggabungkan tes minat, roadmap karier, konsultasi AI, dan
            onboarding minat karier menjadi satu sistem pertumbuhan yang fokus
            dan personal.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={isLoggedIn ? "/dashboard" : "/register"}>
              <span className="hm-button px-5">
                Mulai arah karier
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/roadmap">
              <span className="hm-button-secondary px-5">
                Lihat roadmap
                <Route className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="hm-panel relative overflow-hidden p-5 md:p-6"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--hm-accent-bright),var(--hm-accent-2),var(--hm-accent))]" />
          <div className="flex items-start justify-between gap-4 border-b border-[var(--hm-border)] pb-5">
            <div>
              <p className="hm-kicker">Gamified growth loop</p>
              <h2 className="hm-display mt-3 text-3xl leading-tight">
                Preview sistem belajar yang terasa hidup.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                XP, daily quest, course path, dan quick consult sedang masuk
                pipeline produk untuk akun yang sudah daftar.
              </p>
            </div>
            <div className="hidden rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.18)] px-3 py-2 text-right sm:block">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-accent)]">
                Level
              </p>
              <p className="hm-display text-2xl text-[var(--hm-text)]">01</p>
            </div>
          </div>

          <div className="mt-5 rounded-[var(--hm-radius-lg)] border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hm-muted)]">
                  XP Preview
                </p>
                <p className="hm-display mt-1 text-3xl">Level 7</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-muted)]">
                <LockKeyhole className="h-3.5 w-3.5" />
                Coming soon
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] text-[var(--hm-muted)]">
              <span>1,520 XP</span>
              <span>Level 8</span>
            </div>
            <div className="hm-progress mt-4 h-2">
              <span style={{ width: "76%" }} />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <MiniQuestPreview />
            <MiniCoursePreview />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["3", "planned modules"],
              ["P1", "XP + path"],
              ["P2", "daily quest"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-3"
              >
                <p className="hm-display text-2xl text-[var(--hm-accent)]">
                  {value}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-[var(--hm-muted)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="hm-container pb-16">
        <div className="mx-auto mb-9 max-w-3xl text-center">
            <p className="hm-kicker">Coming Soon</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Belajar karier terasa seperti main game.
            </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
            XP, quest harian, rank kompetitif, dan course berbasis jalur karier
            kamu - semua dalam satu tempat.
          </p>
        </div>

        <GameQuestPreview />
      </section>

      <section className="hm-container pb-16">
        <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="hm-kicker">Competitive rank / coming soon</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Leaderboard yang mengukur progres belajar nyata.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--hm-muted)]">
              Rank naik dari quest selesai, course progress, dan milestone
              roadmap. Bukan sekadar lama online, tapi bukti kamu benar-benar
              membangun skill. Saat rilis, league ini aktif untuk akun
              terdaftar agar progress tiap user bisa tersimpan dan dibandingkan.
            </p>
          </div>

          <div className="hm-panel overflow-hidden p-5">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="hm-kicker">Career League</p>
                <h3 className="hm-display mt-2 text-3xl">Top growth this week</h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border-strong)] bg-[var(--hm-surface-muted)] px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-[var(--hm-accent)]">
                <Crown className="h-3.5 w-3.5" />
                Coming Soon
              </span>
            </div>

            <div className="mb-2 hidden grid-cols-[70px_1.25fr_80px_120px_150px] gap-3 px-3 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-faint)] sm:grid">
              <span>Rank</span>
              <span>Name</span>
              <span>Level</span>
              <span>XP this week</span>
              <span>Badge</span>
            </div>

            <div className="space-y-3">
              {leaderboardRows.map((row) => (
                <LeaderboardRow key={row.rank} row={row} />
              ))}
              <YourPositionRow />
            </div>
          </div>
        </div>
      </section>

      <section className="hm-container hm-section">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="hm-kicker">Product pillars</p>
            <h2 className="hm-display mt-3 text-4xl md:text-5xl">
              Serious career growth, with a loop users want to return to.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[var(--hm-muted)]">
            The product stays focused on career outcomes while preparing the
            foundation for gamified learning modules.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {productPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.title}
                whileHover={{ y: -4 }}
                className="hm-panel p-6"
              >
                <Icon className="h-6 w-6 text-[var(--hm-accent)]" />
                <h3 className="hm-display mt-8 text-2xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                  {pillar.copy}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="hm-container pb-16">
        <div className="hm-panel grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
          <div>
            <p className="hm-kicker">Trust layer</p>
            <h2 className="hm-display mt-3 text-3xl">
              Built for decisions that affect real futures.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Private session auth", ShieldCheck],
              ["Career-first roadmap", Compass],
              ["Progress visibility", BarChart3],
            ].map(([label, Icon]) => (
              <div key={label} className="hm-card flex items-center gap-3 p-4">
                <Icon className="h-5 w-5 text-[var(--hm-accent-2)]" />
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-container pb-20">
        <div className="mb-8 flex items-center gap-3 text-sm font-semibold text-[var(--hm-muted)]">
          <CheckCircle2 className="h-4 w-4 text-[var(--hm-accent)]" />
          Social proof from H-Mate users
        </div>
      </section>
      <TestimonialsSection />
      <Footer />
    </main>
  );
}

function GameQuestPreview() {
  const mapNodes = [
    { label: "Career Fit", state: "done", icon: CheckCircle2 },
    { label: "Skill Sprint", state: "done", icon: Flame },
    { label: "Portfolio", state: "active", icon: Target },
    { label: "Interview Lab", state: "locked", icon: LockKeyhole },
    { label: "Career League", state: "locked", icon: Crown },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="hm-game-stage"
    >
      <div className="hm-float-card hm-float-rank">
        <span className="hm-rank-emblem hm-rank-diamond">
          <Gem className="h-4 w-4" />
        </span>
        <div>
          <p>Diamond Rank</p>
          <span>Top 4% this week</span>
        </div>
      </div>

      <div className="hm-float-card hm-float-xp">
        <Trophy className="h-5 w-5" />
        <span>+50 XP</span>
      </div>

      <div className="hm-float-card hm-float-quest">
        <CheckCircle2 className="h-5 w-5" />
        <div>
          <p>Quest Complete!</p>
          <span>+20 coins</span>
        </div>
      </div>

      <div className="hm-float-card hm-float-ai">
        <div className="hm-ai-dot">AI</div>
        <p>Based on your UI Design path, your next move is a portfolio case study.</p>
      </div>

      <div className="hm-browser-mock">
        <div className="hm-browser-chrome">
          <div className="flex items-center gap-1.5">
            <span className="hm-browser-dot" />
            <span className="hm-browser-dot" />
            <span className="hm-browser-dot" />
          </div>
          <div className="hm-browser-url">h-mate.app/dashboard</div>
          <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-faint)]">
            Live preview
          </span>
        </div>

        <div className="hm-app-screen">
          <div className="hm-app-topbar">
            <div className="flex min-w-0 items-center gap-3">
              <div className="hm-player-token">HM</div>
              <div className="min-w-0">
                <p className="hm-display truncate text-xl">
                  Level 7 - Career Builder
                </p>
                <p className="text-xs font-semibold text-[var(--hm-muted)]">
                  UI Design Path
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

          <div className="hm-app-body">
            <div className="hm-career-map">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="hm-kicker">Career Quest Map</p>
                  <h3 className="hm-display mt-1 text-3xl">UI Design Path</h3>
                </div>
                <span className="rounded-full border border-[var(--hm-border-strong)] bg-[var(--hm-surface-strong)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-accent)]">
                  P1-M4
                </span>
              </div>

              <div className="hm-map-lane">
                {mapNodes.map((node) => {
                  const Icon = node.icon;

                  return (
                    <div key={node.label} className="hm-map-step">
                      <div className={`hm-map-node hm-map-node-${node.state}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="hm-map-copy">
                        <p>{node.label}</p>
                        <span>
                          {node.state === "done"
                            ? "Unlocked"
                            : node.state === "active"
                              ? "Now playing"
                              : "Locked"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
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
              <div className="mt-5 rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-3">
                <div className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--hm-accent-2)]">
                  <MessageSquare className="h-4 w-4" />
                  AI Hint
                </div>
                <p className="text-sm leading-6 text-[var(--hm-muted)]">
                  Next strongest move: publish one portfolio case study.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MiniQuestPreview() {
  return (
    <div className="rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-accent)]">
          Daily quest
        </span>
        <span className="text-[10px] font-bold text-[var(--hm-muted)]">+50 XP</span>
      </div>
      <p className="text-xs font-bold leading-5 text-[var(--hm-text)]">
        Finish 2 lessons in your chosen career path
      </p>
    </div>
  );
}

function MiniCoursePreview() {
  return (
    <div className="rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[var(--hm-accent-2)]">
          Course path
        </span>
        <BookOpen className="h-4 w-4 text-[var(--hm-accent-2)]" />
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-[var(--hm-text)]">
          <span>Role Skill Sprint</span>
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--hm-success)]" />
        </div>
        <div className="flex items-center justify-between text-xs font-bold text-[var(--hm-muted)]">
          <span>Specialist Lab</span>
          <LockKeyhole className="h-3.5 w-3.5 text-[var(--hm-faint)]" />
        </div>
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
        isTopRank ? "hm-leader-row-top py-4" : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)]"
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
          XP this week
        </p>
        <p className="text-sm font-black text-[var(--hm-accent)]">{row.xp}</p>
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
    <div className="grid gap-3 rounded-[var(--hm-radius-md)] border border-dashed border-[var(--hm-border-strong)] bg-[var(--hm-surface-muted)] p-3 opacity-85 sm:grid-cols-[70px_1.25fr_80px_120px_150px] sm:items-center">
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
        <Target className="h-4 w-4" />
        Placement
      </div>
    </div>
  );
}
