"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  ChevronLeft,
  Loader2,
  Route,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  API_URL,
  analyzeResults,
  generateQuestions,
  saveTestResult,
} from "@/lib/api";
import { buttonPrimary, buttonSecondary } from "@/lib/uiStyles";

const MAX_RETRIES = 3;

export default function TesMinatPage() {
  const [step, setStep] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const progress =
    questions.length > 0
      ? ((currentQuestionIndex + 1) / questions.length) * 100
      : 0;

  const handleStartTest = async () => {
    setStep("loading");
    setError(null);

    try {
      let userAge = null;

      try {
        const userResponse = await fetch("/api/auth/me");
        if (userResponse.ok) {
          const userData = await userResponse.json();
          userAge = userData.user?.age;
        }
      } catch (ageError) {
        console.log("Could not fetch user age");
      }

      let response;
      let currentRetry = 0;

      while (currentRetry <= MAX_RETRIES) {
        try {
          response = await generateQuestions(25, userAge);

          if (
            !response?.data?.questions ||
            response.data.questions.length === 0
          ) {
            throw new Error("No questions generated");
          }

          break;
        } catch (generationError) {
          currentRetry++;

          if (currentRetry > MAX_RETRIES) {
            throw generationError;
          }

          toast.loading(`Mencoba lagi... (${currentRetry}/${MAX_RETRIES})`);
          await new Promise((resolve) =>
            setTimeout(resolve, 1000 * currentRetry)
          );
        }
      }

      setQuestions(response.data.questions);
      setRetryCount(0);
      setCurrentQuestionIndex(0);
      setAnswers([]);
      setSelectedOption(null);
      setStep("test");
      toast.success(`${response.data.questions.length} pertanyaan siap`);
    } catch (generationError) {
      console.error("Failed to generate questions:", generationError);
      setError(
        generationError.message === "No questions generated"
          ? "AI belum berhasil menyusun pertanyaan. Coba mulai ulang."
          : "Terjadi kesalahan saat memuat pertanyaan. Silakan coba lagi."
      );
      setRetryCount((value) => value + 1);
      setStep("error");
      toast.error("Gagal generate pertanyaan");
    }
  };

  const handleAnswer = () => {
    if (!selectedOption || !currentQuestion) return;

    const newAnswer = {
      question: currentQuestion.question,
      selectedOption: currentQuestion.options.find(
        (option) => option.value === selectedOption
      ),
    };

    const nextAnswers = [...answers, newAnswer];
    setAnswers(nextAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex === questions.length - 1) {
      analyzeTest(nextAnswers);
    } else {
      setCurrentQuestionIndex((index) => index + 1);
    }
  };

  const analyzeTest = async (finalAnswers) => {
    setStep("analyzing");

    try {
      const response = await analyzeResults(finalAnswers);

      try {
        const saveResponse = await saveTestResult(
          "minat_bakat",
          questions,
          finalAnswers,
          response.data
        );

        if (saveResponse.success) {
          toast.success("Hasil tes berhasil disimpan");
        } else {
          toast.error("Gagal menyimpan hasil tes");
        }
      } catch (saveError) {
        console.error("Error saving test result:", saveError);
        toast.error("Terjadi kesalahan saat menyimpan hasil");
      }

      setResult(response.data);
      setStep("result");
    } catch (analysisError) {
      console.error("Error analyzing results:", analysisError);
      toast.error("Gagal menganalisis hasil. Coba lagi ya.");
      setStep("start");
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((index) => index - 1);
      setAnswers((value) => value.slice(0, -1));
      setSelectedOption(null);
    }
  };

  const handleCareerRoadmap = async (career) => {
    try {
      setStep("generating-roadmap");

      const roadmapResponse = await fetch(`${API_URL}/api/roadmap/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetRole: career.title,
          currentStatus: "pelajar",
          hasGoal: true,
          existingSkills: career.skills_needed || [],
        }),
      });

      if (!roadmapResponse.ok) {
        throw new Error("Gagal generate roadmap");
      }

      const roadmapData = await roadmapResponse.json();

      if (!roadmapData.success) {
        throw new Error(roadmapData.message || "Gagal generate roadmap");
      }

      const saveResponse = await fetch("/api/roadmaps/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: roadmapData.data.title,
          targetRole: career.title,
          currentStatus: "pelajar",
          roadmapData: roadmapData.data,
          estimatedTime: roadmapData.data.estimatedTime,
        }),
      });

      if (!saveResponse.ok) {
        throw new Error("Gagal save roadmap");
      }

      const savedRoadmap = await saveResponse.json();
      window.location.href = `/roadmap/${savedRoadmap.data.id}`;
    } catch (roadmapError) {
      console.error("Error generating roadmap:", roadmapError);
      toast.error(`Gagal membuat roadmap: ${roadmapError.message}`);
      setStep("result");
    }
  };

  return (
    <main className={`hm-page ${step === "start" ? "hm-page-lock" : ""}`}>
      <div className="border-b border-[var(--hm-border)] bg-[var(--hm-header-bg)] backdrop-blur-2xl">
        <div className="hm-container flex items-center gap-4 py-4">
          <Link href="/">
            <span className="hm-button-secondary h-10 w-10 min-h-10 p-0">
              <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
          <div className="flex-1">
            <p className="hm-kicker">Assessment</p>
            <h1 className="hm-display text-2xl">Tes Minat Bakat</h1>
          </div>
          {step === "test" && (
            <span className="text-sm font-bold text-[var(--hm-accent)]">
              {currentQuestionIndex + 1}/{questions.length}
            </span>
          )}
        </div>
        {step === "test" && (
          <div className="hm-progress h-1">
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <section className={`hm-container ${step === "start" ? "py-6" : "py-10"}`}>
        <AnimatePresence mode="wait">
          {step === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid min-h-[calc(100vh-72px-73px-48px)] items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]"
            >
              <div>
                <p className="hm-kicker">Signal before strategy</p>
                <h2 className="hm-display mt-4 text-5xl leading-none md:text-6xl">
                  Rasakan tes yang seperti sesi membaca arah, bukan form biasa.
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-[var(--hm-muted)]">
                  H-Mate akan menyusun pertanyaan adaptif untuk membaca minat,
                  cara kerja, dan potensi arah kariermu.
                </p>
                <button
                  type="button"
                  onClick={handleStartTest}
                  className={`mt-8 px-5 ${buttonPrimary}`}
                >
                  Mulai Assessment
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="hm-panel p-6">
                <p className="hm-kicker">What happens next</p>
                <div className="mt-5 space-y-3">
                  {["Jawab pertanyaan", "Terima analisis", "Pilih career path", "Generate roadmap"].map(
                    (item, index) => (
                      <div key={item} className="hm-card flex items-center gap-3 p-4">
                        <span className="flex h-7 w-7 items-center justify-center rounded-[var(--hm-radius-sm)] border border-[var(--hm-border-strong)] text-xs font-black text-[var(--hm-accent)]">
                          {index + 1}
                        </span>
                        <span className="font-semibold">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === "loading" && <ProcessState title="Menyusun pertanyaan" />}
          {step === "analyzing" && <ProcessState title="Menganalisis jawaban" />}
          {step === "generating-roadmap" && (
            <ProcessState title="Membuat roadmap dari hasil tes" />
          )}

          {step === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="hm-panel mx-auto max-w-2xl p-8 text-center"
            >
              <Brain className="mx-auto h-10 w-10 text-[var(--hm-danger)]" />
              <h2 className="hm-display mt-5 text-3xl">Assessment belum siap</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                {error}
              </p>
              <button
                type="button"
                onClick={handleStartTest}
                className={`mt-6 px-5 ${buttonPrimary}`}
              >
                Coba Lagi ({retryCount})
              </button>
            </motion.div>
          )}

          {step === "test" && currentQuestion && (
            <motion.div
              key={`question-${currentQuestionIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto max-w-4xl"
            >
              <div className="hm-panel p-6 md:p-8">
                <p className="hm-kicker">Question {currentQuestionIndex + 1}</p>
                <h2 className="hm-display mt-4 text-3xl md:text-4xl">
                  {currentQuestion.question}
                </h2>

                <div className="mt-8 grid gap-3">
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedOption === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSelectedOption(option.value)}
                        className={`rounded-[var(--hm-radius-md)] border p-5 text-left ${
                          isSelected
                            ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.09)]"
                            : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)] hover:border-[rgba(111,143,0,0.24)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-semibold">
                            {option.text || option.label}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="h-5 w-5 text-[var(--hm-accent)]" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    className={`${buttonSecondary} px-5 disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={handleAnswer}
                    disabled={!selectedOption}
                    className={`${buttonPrimary} px-5 disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    {currentQuestionIndex === questions.length - 1
                      ? "Lihat Hasil"
                      : "Lanjut"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto max-w-5xl"
            >
              <div className="hm-panel p-6 md:p-8">
                <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="hm-kicker">Assessment result</p>
                    <h2 className="hm-display mt-3 text-4xl">
                      {result.personality_type}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--hm-muted)]">
                      {result.description}
                    </p>
                  </div>
                  <Award className="h-10 w-10 text-[var(--hm-accent)]" />
                </div>

                <section className="mb-8">
                  <div className="mb-4 flex items-center gap-2">
                    <Target className="h-5 w-5 text-[var(--hm-accent)]" />
                    <h3 className="hm-display text-2xl">Karier yang cocok</h3>
                  </div>
                  <div className="grid gap-3">
                    {(result.recommended_careers || []).map((career, index) => (
                      <button
                        key={`${career.title}-${index}`}
                        type="button"
                        onClick={() => handleCareerRoadmap(career)}
                        className="hm-card p-5 text-left hover:border-[var(--hm-border-strong)]"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h4 className="hm-display text-2xl">{career.title}</h4>
                            <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
                              {career.reason}
                            </p>
                          </div>
                          <span className="rounded-[var(--hm-radius-sm)] border border-[var(--hm-border-strong)] px-3 py-1 text-xs font-black text-[var(--hm-accent)]">
                            {career.match_percentage}% match
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {(career.skills_needed || []).map((skill) => (
                            <span key={skill} className="hm-card px-3 py-1 text-xs text-[var(--hm-muted)]">
                              {skill}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--hm-accent)]">
                          Generate roadmap <Route className="h-4 w-4" />
                        </p>
                      </button>
                    ))}
                  </div>
                </section>

                <div className="grid gap-4 md:grid-cols-3">
                  <ResultList title="Kekuatan" items={result.strengths} icon={Sparkles} />
                  <ResultList
                    title="Area tumbuh"
                    items={result.development_areas}
                    icon={Brain}
                  />
                  <ResultList title="Next steps" items={result.next_steps} icon={ArrowRight} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}

function ProcessState({ title }) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="hm-panel mx-auto max-w-2xl p-8 text-center"
    >
      <Loader2 className="mx-auto h-10 w-10 animate-spin text-[var(--hm-accent)]" />
      <h2 className="hm-display mt-5 text-3xl">{title}</h2>
      <p className="mt-3 text-sm text-[var(--hm-muted)]">
        H-Mate sedang membaca sinyal karier dan menyiapkan hasil yang bisa
        dipakai.
      </p>
    </motion.div>
  );
}

function ResultList({ title, items = [], icon: Icon }) {
  return (
    <div className="hm-card p-5">
      <Icon className="h-5 w-5 text-[var(--hm-accent-2)]" />
      <h3 className="hm-display mt-5 text-xl">{title}</h3>
      <div className="mt-4 space-y-2">
        {items?.length ? (
          items.map((item, index) => (
            <div key={`${item}-${index}`} className="flex gap-2 text-sm text-[var(--hm-muted)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hm-accent)]" />
              <span>{item}</span>
            </div>
          ))
        ) : (
          <p className="text-sm text-[var(--hm-muted)]">Belum tersedia.</p>
        )}
      </div>
    </div>
  );
}
