"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  Map,
  Sparkles,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { updateRoadmapProgress } from "@/lib/api";
import {
  badgeNeutral,
  badgeSuccess,
  badgeWarning,
  buttonPrimary,
  buttonSecondary,
  cardGlass,
  cardSubtle,
} from "@/lib/uiStyles";

const getResourceName = (resource) =>
  typeof resource === "string" ? resource : resource?.name || "Resource";

const getResourceType = (resource) =>
  typeof resource === "string" ? null : resource?.type;

function LoadingState({ reduceMotion }) {
  return (
    <main className="hm-page flex min-h-screen items-center justify-center px-4">
      <div className={`${cardGlass} w-full max-w-md p-8 text-center`}>
        <motion.div
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { rotate: [0, 360], scale: [1, 1.06, 1] }
          }
          transition={
            reduceMotion
              ? { duration: 0.2 }
              : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          }
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-[var(--hm-radius-lg)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]"
        >
          <Sparkles className="h-7 w-7 text-[var(--hm-accent)]" />
        </motion.div>
        <h1 className="hm-display mt-6 text-3xl tracking-[-0.04em]">
          Memuat roadmap
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
          Mengambil artifact karier dan progres terbarumu.
        </p>
        <div className="hm-progress mt-7 h-2">
          <motion.span
            animate={reduceMotion ? { width: "70%" } : { x: ["-100%", "180%"] }}
            transition={
              reduceMotion
                ? { duration: 0.2 }
                : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            }
            className="w-1/2"
          />
        </div>
      </div>
    </main>
  );
}

function ErrorState({ error }) {
  return (
    <main className="hm-page flex min-h-screen items-center justify-center px-4">
      <div className={`${cardGlass} w-full max-w-md p-8 text-center`}>
        <p className="hm-kicker mb-3">Roadmap unavailable</p>
        <h1 className="hm-display text-3xl tracking-[-0.04em]">
          {error || "Roadmap tidak ditemukan"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
          Coba kembali ke dashboard atau buat roadmap baru.
        </p>
        <Link href="/dashboard" className={`${buttonPrimary} mt-7 w-full px-5`}>
          Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}

export default function RoadmapDetailPage() {
  const params = useParams();
  const roadmapId = params.id;
  const reduceMotion = useReducedMotion();
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRoadmap = useCallback(async () => {
    try {
      const response = await fetch(`/api/roadmaps/${roadmapId}`);

      if (!response.ok) {
        throw new Error("Roadmap tidak ditemukan");
      }

      const data = await response.json();
      setRoadmapData(data.data);
    } catch (err) {
      console.error("Error loading roadmap:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [roadmapId]);

  useEffect(() => {
    loadRoadmap();
  }, [loadRoadmap]);

  if (loading) {
    return <LoadingState reduceMotion={reduceMotion} />;
  }

  if (error || !roadmapData?.roadmap) {
    return <ErrorState error={error} />;
  }

  const storedRoadmap = roadmapData.roadmap;
  const roadmap = storedRoadmap.roadmapData || {};
  const phases = Array.isArray(roadmap.phases) ? roadmap.phases : [];
  const progress = roadmapData.progress;
  const completedPhases = Array.isArray(progress?.completedPhases)
    ? progress.completedPhases
    : [];
  const progressPercentage = progress?.progressPercentage || 0;
  const completedSkills = progress?.completedSkills || [];

  const handleTogglePhase = async (phaseIndex) => {
    const isCompleted = completedPhases.includes(phaseIndex);
    const nextCompletedPhases = isCompleted
      ? completedPhases.filter((idx) => idx !== phaseIndex)
      : [...completedPhases, phaseIndex].sort((a, b) => a - b);

    const nextCompletedSkills = nextCompletedPhases.flatMap((idx) => {
      const phase = phases[idx];
      return Array.isArray(phase?.skills) ? phase.skills : [];
    });

    const nextProgressPercentage =
      phases.length > 0
        ? Math.round((nextCompletedPhases.length / phases.length) * 100)
        : 0;
    const previousProgress = progress;

    setRoadmapData((prev) => ({
      ...prev,
      progress: {
        ...(prev.progress || {}),
        completedPhases: nextCompletedPhases,
        completedSkills: nextCompletedSkills,
        progressPercentage: nextProgressPercentage,
      },
    }));

    const result = await updateRoadmapProgress(
      roadmapId,
      nextCompletedPhases,
      nextCompletedSkills,
      nextProgressPercentage
    );

    if (!result.success) {
      setRoadmapData((prev) => ({
        ...prev,
        progress: previousProgress,
      }));
      toast.error(result.error || "Gagal memperbarui progress roadmap");
      return;
    }

    setRoadmapData((prev) => ({
      ...prev,
      progress: result.data,
    }));
    toast.success(
      isCompleted ? "Progress phase dibatalkan" : "Progress phase disimpan"
    );
  };

  return (
    <main className="hm-page">
      <section className="hm-section pb-10">
        <div className="hm-container">
          <Link
            href="/dashboard"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hm-muted)] hover:text-[var(--hm-text)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke dashboard
          </Link>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="hm-kicker mb-4">Saved Career Artifact</p>
              <h1 className="hm-display max-w-4xl text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">
                {storedRoadmap.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--hm-muted)]">
                {roadmap.overview ||
                  "Roadmap personal yang bisa kamu jalankan fase demi fase."}
              </p>
            </div>

            <div className={`${cardGlass} p-5`}>
              <div className="mb-5 flex items-center justify-between">
                <span className={badgeWarning}>
                  {storedRoadmap.targetRole}
                </span>
                <span className={badgeNeutral}>
                  {storedRoadmap.currentStatus}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className={cardSubtle + " p-4"}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                    Progress
                  </p>
                  <p className="mt-2 text-3xl font-black text-[var(--hm-text)]">
                    {progressPercentage}%
                  </p>
                </div>
                <div className={cardSubtle + " p-4"}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                    Fase
                  </p>
                  <p className="mt-2 text-3xl font-black text-[var(--hm-text)]">
                    {phases.length}
                  </p>
                </div>
                <div className={cardSubtle + " p-4"}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                    Skill
                  </p>
                  <p className="mt-2 text-3xl font-black text-[var(--hm-text)]">
                    {completedSkills.length}
                  </p>
                </div>
              </div>
              <div className="hm-progress mt-5 h-2">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hm-container pb-24">
        <div className="grid gap-5 lg:grid-cols-[0.74fr_0.26fr]">
          <div className={`${cardGlass} p-5 md:p-8`}>
            <div className="mb-8 flex flex-col gap-4 border-b border-[var(--hm-border)] pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="hm-kicker mb-3">Execution Timeline</p>
                <h2 className="hm-display text-4xl tracking-[-0.04em]">
                  Tahapan pembelajaran
                </h2>
              </div>
              <span className={badgeNeutral}>
                <Clock className="h-3.5 w-3.5" />
                {roadmap.estimatedTime || storedRoadmap.estimatedTime || "Timeline"}
              </span>
            </div>

            <div className="relative space-y-5">
              <div className="absolute left-5 top-5 hidden h-[calc(100%-2rem)] w-px bg-[var(--hm-border)] md:block" />
              {phases.map((phase, index) => {
                const isCompleted = completedPhases.includes(index);

                return (
                  <motion.article
                    key={`${phase.phase}-${index}`}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative grid gap-5 md:grid-cols-[44px_1fr]"
                  >
                    <button
                      type="button"
                      onClick={() => handleTogglePhase(index)}
                      className={`relative z-10 hidden h-11 w-11 items-center justify-center rounded-full border md:flex ${
                        isCompleted
                          ? "border-[rgba(97,240,164,0.46)] bg-[rgba(97,240,164,0.12)] text-[var(--hm-success)]"
                          : "border-[var(--hm-border)] bg-[var(--hm-bg)] text-[var(--hm-faint)] hover:border-[var(--hm-border-strong)] hover:text-[var(--hm-accent)]"
                      }`}
                      aria-label={`Toggle fase ${index + 1}`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>

                    <div
                      className={`${cardSubtle} p-5 md:p-6 ${
                        isCompleted
                          ? "border-[rgba(97,240,164,0.26)] bg-[rgba(97,240,164,0.055)]"
                          : ""
                      }`}
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <div className="mb-3 flex items-center gap-2 md:hidden">
                            {isCompleted ? (
                              <span className={badgeSuccess}>Selesai</span>
                            ) : (
                              <span className={badgeNeutral}>Belum</span>
                            )}
                          </div>
                          <h3 className="text-xl font-black text-[var(--hm-text)]">
                            {phase.phase || `Fase ${index + 1}`}
                          </h3>
                          <p className="mt-3 leading-7 text-[var(--hm-muted)]">
                            {phase.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2">
                          {phase.duration && (
                            <span className={badgeNeutral}>{phase.duration}</span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleTogglePhase(index)}
                            className={`px-3 py-2 text-xs ${
                              isCompleted ? badgeSuccess : buttonSecondary
                            }`}
                          >
                            {isCompleted ? "Tandai Belum" : "Tandai Selesai"}
                          </button>
                        </div>
                      </div>

                      {Array.isArray(phase.skills) && phase.skills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {phase.skills.map((skill) => (
                            <span
                              key={skill}
                              className={
                                completedSkills.includes(skill)
                                  ? badgeSuccess
                                  : badgeNeutral
                              }
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-6 grid gap-4 xl:grid-cols-2">
                        {Array.isArray(phase.learningResources) &&
                          phase.learningResources.length > 0 && (
                            <div>
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                                Resource
                              </p>
                              <div className="space-y-2">
                                {phase.learningResources
                                  .slice(0, 4)
                                  .map((resource, resourceIndex) => (
                                    <div
                                      key={`${getResourceName(resource)}-${resourceIndex}`}
                                      className="flex items-center gap-3 text-sm text-[var(--hm-muted)]"
                                    >
                                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--hm-accent)]" />
                                      <span>{getResourceName(resource)}</span>
                                      {getResourceType(resource) && (
                                        <span className="text-[var(--hm-faint)]">
                                          / {getResourceType(resource)}
                                        </span>
                                      )}
                                    </div>
                                  ))}
                              </div>
                            </div>
                          )}

                        {Array.isArray(phase.milestones) &&
                          phase.milestones.length > 0 && (
                            <div>
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                                Milestone
                              </p>
                              <div className="space-y-2">
                                {phase.milestones
                                  .slice(0, 4)
                                  .map((milestone) => (
                                    <div
                                      key={milestone}
                                      className="flex items-start gap-3 text-sm text-[var(--hm-muted)]"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hm-success)]" />
                                      <span>{milestone}</span>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <aside className="space-y-5">
            <div className={`${cardGlass} p-5`}>
              <p className="hm-kicker mb-3">Focus</p>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)]">
                  <Target className="h-5 w-5 text-[var(--hm-accent)]" />
                </div>
                <div>
                  <h3 className="font-black text-[var(--hm-text)]">
                    {storedRoadmap.targetRole}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                    Fokuskan effort mingguan ke fase aktif agar roadmap ini
                    tetap terasa kecil dan bisa dieksekusi.
                  </p>
                </div>
              </div>
            </div>

            {Array.isArray(roadmap.careerTips) && roadmap.careerTips.length > 0 && (
              <div className={`${cardGlass} p-5`}>
                <p className="hm-kicker mb-3">Career Notes</p>
                <div className="space-y-3">
                  {roadmap.careerTips.slice(0, 4).map((tip) => (
                    <div
                      key={tip}
                      className={`${cardSubtle} p-4 text-sm leading-6 text-[var(--hm-muted)]`}
                    >
                      {tip}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`${cardGlass} p-5`}>
              <p className="hm-kicker mb-3">Next Move</p>
              <div className="grid gap-3">
                <Link href="/roadmap" className={`${buttonSecondary} px-4`}>
                  <Map className="h-4 w-4" />
                  Buat Roadmap Baru
                </Link>
                <Link href="/konsultasi" className={`${buttonPrimary} px-4`}>
                  <Loader2 className="h-4 w-4" />
                  Konsultasi AI
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
