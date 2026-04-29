"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brain, CheckCircle2, Loader2, Map, Sparkles } from "lucide-react";
import { badgeNeutral, badgeSuccess, badgeWarning, cardGlass, cardSubtle } from "@/lib/uiStyles";

const careerFacts = [
  "Skill yang dipraktikkan dalam project nyata biasanya lebih cepat menempel.",
  "Roadmap yang bagus membatasi fokus, bukan menambah daftar tanpa ujung.",
  "Career switch paling sehat dimulai dari transfer skill yang sudah kamu punya.",
  "Portfolio kecil yang konsisten sering lebih kuat daripada sertifikat yang acak.",
];

export default function RoadmapLoadingScreen({ targetRole, userType }) {
  const [aiLogs, setAiLogs] = useState([]);
  const [currentFact, setCurrentFact] = useState(0);

  const logs = useMemo(
    () => [
      { time: 0, text: "Connecting to H-Mate Career Engine", type: "info" },
      { time: 700, text: "Profile context locked", type: "success" },
      { time: 1400, text: `Target analyzed: ${targetRole}`, type: "info" },
      {
        time: 2400,
        text: `Path mode: ${userType === "pelajar" ? "Student" : "Professional"}`,
        type: "detail",
      },
      { time: 3400, text: "Mapping foundation skills", type: "info" },
      { time: 4700, text: "Sequencing milestones", type: "info" },
      { time: 6000, text: "Curating learning resources", type: "info" },
      { time: 7600, text: "Roadmap artifact almost ready", type: "success" },
    ],
    [targetRole, userType]
  );

  useEffect(() => {
    const timers = logs.map((log) =>
      setTimeout(() => {
        setAiLogs((prev) => [...prev, log]);
      }, log.time)
    );

    const factInterval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % careerFacts.length);
    }, 3600);

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      clearInterval(factInterval);
    };
  }, [logs]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      className="mx-auto max-w-5xl"
    >
      <div className={`${cardGlass} overflow-hidden p-5 md:p-8`}>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <div className="mb-8 flex items-start gap-5">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--hm-radius-lg)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-8px] rounded-[var(--hm-radius-lg)] border border-dashed border-[rgba(217,255,63,0.32)]"
                />
                <Map className="h-7 w-7 text-[var(--hm-accent)]" />
              </div>
              <div>
                <span className={badgeWarning}>Generating</span>
                <h2 className="hm-display mt-4 text-4xl leading-none tracking-[-0.04em]">
                  Merakit roadmap untuk {targetRole || "arah kariermu"}.
                </h2>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={`${cardSubtle} p-4`}>
                <div className="mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-[var(--hm-accent-2)]" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                    Context
                  </span>
                </div>
                <p className="text-sm leading-6 text-[var(--hm-muted)]">
                  Menyesuaikan level, status, dan target agar roadmap tidak terasa template.
                </p>
              </div>
              <div className={`${cardSubtle} p-4`}>
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--hm-accent)]" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                    Output
                  </span>
                </div>
                <p className="text-sm leading-6 text-[var(--hm-muted)]">
                  Hasilnya berupa fase, skill, milestone, dan resource yang bisa dieksekusi.
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentFact}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-5 rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.07)] p-4 text-sm leading-6 text-[var(--hm-muted)]"
              >
                {careerFacts[currentFact]}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="overflow-hidden rounded-[var(--hm-radius-lg)] border border-[var(--hm-border)] bg-[#050604]/80">
            <div className="flex items-center justify-between border-b border-[var(--hm-border)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--hm-danger)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--hm-warning)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--hm-success)]" />
              </div>
              <span className={badgeNeutral}>Career Engine</span>
            </div>

            <div className="min-h-[320px] space-y-3 p-4 font-mono text-sm">
              {aiLogs.map((log, index) => (
                <motion.div
                  key={`${log.text}-${index}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-start gap-3 ${
                    log.type === "success"
                      ? "text-[var(--hm-success)]"
                      : log.type === "detail"
                      ? "text-[var(--hm-faint)]"
                      : "text-[var(--hm-muted)]"
                  }`}
                >
                  <span className="text-[var(--hm-faint)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{log.text}</span>
                  {log.type === "success" && <CheckCircle2 className="h-4 w-4" />}
                </motion.div>
              ))}

              <div className="flex items-center gap-3 text-[var(--hm-muted)]">
                <Loader2 className="h-4 w-4 animate-spin text-[var(--hm-accent)]" />
                <span>Waiting for final structure...</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[var(--hm-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className={badgeSuccess}>Background safe</span>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
            Estimasi 30-60 detik
          </p>
        </div>
      </div>
    </motion.div>
  );
}
