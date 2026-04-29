"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  Bot,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  Loader2,
  Map,
  MessageSquare,
  Send,
  Sparkles,
  Target,
  User,
  Zap,
} from "lucide-react";
import {
  analyzeMiniTest,
  generateMiniTest,
  generateRoadmap,
  getNextSteps,
  roadmapConsultation,
  saveRoadmap,
} from "@/lib/api";
import jsPDF from "jspdf";
import RoadmapLoadingScreen from "@/components/RoadmapLoadingScreen";
import {
  badgeNeutral,
  badgeSuccess,
  badgeWarning,
  buttonPrimary,
  buttonSecondary,
  cardGlass,
  cardSubtle,
  inputField,
} from "@/lib/uiStyles";

const steps = ["Mode", "Sinyal", "Artifact", "Coach"];

const getOptionKey = (option) => option?.value ?? option?.label ?? option?.text;

const getResourceName = (resource) =>
  typeof resource === "string" ? resource : resource?.name || "Resource";

const getResourceType = (resource) =>
  typeof resource === "string" ? null : resource?.type;

function StepIndicator({ currentStep }) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-4 gap-2">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;

        return (
          <div key={step} className="group">
            <div
              className={`mb-2 h-1 rounded-full ${
                isActive
                  ? "bg-[linear-gradient(90deg,var(--hm-accent),var(--hm-accent-2))]"
                  : "bg-[var(--hm-surface-muted)]"
              }`}
            />
            <div
              className={`text-xs font-bold uppercase tracking-[0.16em] ${
                isActive ? "text-[var(--hm-accent)]" : "text-[var(--hm-faint)]"
              }`}
            >
              {step}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PageHeader({ currentStep }) {
  return (
    <section className="hm-section pb-8">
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
            <p className="hm-kicker mb-4">Career Roadmap Studio</p>
            <h1 className="hm-display max-w-4xl text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">
              Bikin roadmap karier yang terasa nyata.
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[var(--hm-muted)]">
            Pilih arah, validasi sinyal minat, lalu H-Mate menyusun artifact
            karier yang bisa kamu simpan, jalankan, dan revisi.
          </p>
        </div>

        <div className="mt-12">
          <StepIndicator currentStep={currentStep} />
        </div>
      </div>
    </section>
  );
}

function ChoiceCard({ icon: Icon, title, description, meta, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`${cardGlass} group relative overflow-hidden p-6 text-left`}
    >
      <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--hm-accent),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="mb-8 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)]">
          <Icon className="h-5 w-5 text-[var(--hm-accent)]" />
        </div>
        {meta && <span className={badgeNeutral}>{meta}</span>}
      </div>
      <h3 className="hm-display text-3xl tracking-[-0.03em]">{title}</h3>
      <p className="mt-4 leading-7 text-[var(--hm-muted)]">{description}</p>
    </motion.button>
  );
}

function FieldPanel({ title, eyebrow, description, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      className={`${cardGlass} mx-auto max-w-3xl p-6 md:p-8`}
    >
      <p className="hm-kicker mb-3">{eyebrow}</p>
      <h2 className="hm-display text-4xl tracking-[-0.04em]">{title}</h2>
      <p className="mt-4 max-w-2xl leading-7 text-[var(--hm-muted)]">
        {description}
      </p>
      <div className="mt-8">{children}</div>
    </motion.div>
  );
}

function RoadmapTimeline({ roadmap }) {
  const phases = Array.isArray(roadmap?.phases) ? roadmap.phases : [];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <span className={badgeWarning}>
            {roadmap?.estimatedTime || roadmap?.totalDuration || "Timeline"}
          </span>
          <h2 className="hm-display mt-5 text-4xl tracking-[-0.04em] md:text-5xl">
            {roadmap?.title || "Career Roadmap"}
          </h2>
          {roadmap?.overview && (
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--hm-muted)]">
              {roadmap.overview}
            </p>
          )}
        </div>
        <div className={`${cardSubtle} p-4`}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
            Struktur
          </p>
          <p className="mt-2 text-3xl font-black text-[var(--hm-text)]">
            {phases.length}
          </p>
          <p className="text-sm text-[var(--hm-muted)]">fase belajar</p>
        </div>
      </div>

      <div className="relative space-y-5">
        <div className="absolute left-5 top-5 hidden h-[calc(100%-2rem)] w-px bg-[var(--hm-border)] md:block" />
        {phases.map((phase, index) => (
          <motion.article
            key={`${phase.phase}-${index}`}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="relative grid gap-5 md:grid-cols-[44px_1fr]"
          >
            <div className="relative z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-[var(--hm-border-strong)] bg-[var(--hm-bg)] text-sm font-black text-[var(--hm-accent)] md:flex">
              {index + 1}
            </div>
            <div className={`${cardSubtle} p-5 md:p-6`}>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-black text-[var(--hm-text)]">
                    {phase.phase || `Fase ${index + 1}`}
                  </h3>
                  <p className="mt-3 leading-7 text-[var(--hm-muted)]">
                    {phase.description}
                  </p>
                </div>
                {phase.duration && (
                  <span className="shrink-0 rounded-[var(--hm-radius-sm)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] px-3 py-1 text-xs font-bold text-[var(--hm-muted)]">
                    {phase.duration}
                  </span>
                )}
              </div>

              {Array.isArray(phase.skills) && phase.skills.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {phase.skills.map((skill) => (
                    <span key={skill} className={badgeNeutral}>
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {Array.isArray(phase.learningResources) &&
                  phase.learningResources.length > 0 && (
                    <div>
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--hm-faint)]">
                        Resource
                      </p>
                      <div className="space-y-2">
                        {phase.learningResources.slice(0, 3).map((resource, idx) => (
                          <div
                            key={`${getResourceName(resource)}-${idx}`}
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
                        {phase.milestones.slice(0, 3).map((milestone) => (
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
        ))}
      </div>

      {Array.isArray(roadmap?.careerTips) && roadmap.careerTips.length > 0 && (
        <div className={`${cardGlass} p-6`}>
          <p className="hm-kicker mb-4">Career Notes</p>
          <div className="grid gap-3 md:grid-cols-3">
            {roadmap.careerTips.slice(0, 3).map((tip) => (
              <div key={tip} className={`${cardSubtle} p-4 text-sm leading-6 text-[var(--hm-muted)]`}>
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function RoadmapPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [userType, setUserType] = useState(null);
  const [hasGoal, setHasGoal] = useState(null);
  const [goalInput, setGoalInput] = useState("");
  const [professionInput, setProfessionInput] = useState("");
  const [intention, setIntention] = useState(null);
  const [switchTarget, setSwitchTarget] = useState("");
  const [miniTestQuestions, setMiniTestQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [miniTestAnswers, setMiniTestAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [nextStepsData, setNextStepsData] = useState(null);
  const [consultationMessages, setConsultationMessages] = useState([]);
  const [consultationInput, setConsultationInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [currentRoadmapId, setCurrentRoadmapId] = useState(null);

  const messagesEndRef = useRef(null);
  const currentQuestion = miniTestQuestions[currentQuestionIndex];
  const quizProgress =
    miniTestQuestions.length > 0
      ? ((currentQuestionIndex + 1) / miniTestQuestions.length) * 100
      : 0;
  const isRoadmapLoading =
    isLoading &&
    (loadingMessage === "generating" ||
      loadingMessage.toLowerCase().includes("roadmap") ||
      loadingMessage.toLowerCase().includes("membuat"));
  const hasJourneyStarted =
    currentStep > 0 ||
    userType !== null ||
    hasGoal !== null ||
    goalInput.trim().length > 0 ||
    professionInput.trim().length > 0 ||
    intention !== null ||
    switchTarget.trim().length > 0 ||
    miniTestQuestions.length > 0 ||
    recommendedJobs.length > 0 ||
    roadmap !== null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [consultationMessages]);

  const resetJourney = () => {
    setCurrentStep(0);
    setUserType(null);
    setHasGoal(null);
    setGoalInput("");
    setProfessionInput("");
    setIntention(null);
    setSwitchTarget("");
    setMiniTestQuestions([]);
    setCurrentQuestionIndex(0);
    setMiniTestAnswers([]);
    setSelectedOption(null);
    setRecommendedJobs([]);
    setSelectedJob(null);
    setRoadmap(null);
    setNextStepsData(null);
    setConsultationMessages([]);
    setConsultationInput("");
    setCurrentRoadmapId(null);
  };

  const persistRoadmap = async (roadmapData, targetRole, currentStatus) => {
    try {
      const saveResponse = await saveRoadmap(
        roadmapData.title,
        targetRole,
        currentStatus,
        roadmapData,
        roadmapData.estimatedTime || roadmapData.totalDuration
      );

      if (saveResponse.success) {
        setCurrentRoadmapId(saveResponse.data.id);
        toast.success("Roadmap berhasil disimpan");
      }
    } catch (saveError) {
      console.error("Error saving roadmap:", saveError);
      toast.warning("Roadmap dibuat tapi gagal disimpan");
    }
  };

  const buildRoadmap = async (payload, targetRole, currentStatus) => {
    setIsLoading(true);
    setLoadingMessage("Membuat roadmap karier...");

    try {
      const response = await generateRoadmap(payload);
      setRoadmap(response.data);
      await persistRoadmap(response.data, targetRole, currentStatus);
      setCurrentStep(2);
    } catch (error) {
      toast.error("Gagal membuat roadmap. Coba lagi.");
    } finally {
      setIsLoading(false);
      setLoadingMessage("");
    }
  };

  const handleUserTypeSelect = (type) => {
    setUserType(type);
    setCurrentStep(1);
  };

  const handlePelajarWithGoal = async () => {
    const targetRole = goalInput.trim();
    if (!targetRole) return;

    await buildRoadmap(
      {
        targetRole,
        currentStatus: "pelajar",
        hasGoal: true,
      },
      targetRole,
      "pelajar"
    );
  };

  const startMiniTest = async () => {
    setIsLoading(true);
    setLoadingMessage("Mempersiapkan tes minat...");

    try {
      const response = await generateMiniTest(15);
      setMiniTestQuestions(response.data.questions || []);
      setHasGoal(false);
      toast.success("Tes singkat siap dimulai");
    } catch (error) {
      toast.error("Gagal memuat tes. Coba lagi.");
    } finally {
      setIsLoading(false);
      setLoadingMessage("");
    }
  };

  const handleMiniTestAnswer = () => {
    if (!selectedOption || !currentQuestion) return;

    const selected = currentQuestion.options.find(
      (option) => getOptionKey(option) === selectedOption
    );
    const nextAnswers = [
      ...miniTestAnswers,
      {
        question: currentQuestion.question,
        selectedOption: selected,
      },
    ];

    setMiniTestAnswers(nextAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex === miniTestQuestions.length - 1) {
      analyzeMiniTestResults(nextAnswers);
      return;
    }

    setCurrentQuestionIndex((value) => value + 1);
  };

  const analyzeMiniTestResults = async (answers) => {
    setIsLoading(true);
    setLoadingMessage("Menganalisis jawaban...");

    try {
      const response = await analyzeMiniTest(answers);
      setRecommendedJobs(response.data.recommendedJobs || []);
      toast.success("Analisis selesai");
    } catch (error) {
      toast.error("Gagal menganalisis. Coba lagi.");
    } finally {
      setIsLoading(false);
      setLoadingMessage("");
    }
  };

  const handleJobSelect = async (job) => {
    setSelectedJob(job);
    await buildRoadmap(
      {
        targetRole: job.title,
        currentStatus: "pelajar",
        hasGoal: false,
      },
      job.title,
      "pelajar"
    );
  };

  const handleProfessionalUpgrade = async () => {
    const currentRole = professionInput.trim();
    if (!currentRole || isLoading) return;

    await buildRoadmap(
      {
        targetRole: `${currentRole} - Skill Enhancement`,
        currentStatus: "profesional",
        hasGoal: true,
      },
      `${currentRole} - Skill Enhancement`,
      "profesional"
    );
  };

  const handleProfessionalSwitch = async () => {
    const targetRole = switchTarget.trim();
    if (!targetRole || isLoading) return;

    await buildRoadmap(
      {
        targetRole,
        currentStatus: "profesional",
        hasGoal: true,
        existingSkills: professionInput.trim() ? [professionInput.trim()] : [],
      },
      targetRole,
      "profesional"
    );
  };

  const proceedToNextSteps = async () => {
    if (!roadmap) return;

    setIsLoading(true);
    setLoadingMessage("Menganalisis roadmap...");

    try {
      const response = await getNextSteps(roadmap, [], []);
      setNextStepsData(response.data);
      setCurrentStep(3);
      toast.success("Rekomendasi siap");
    } catch (error) {
      toast.error("Gagal membuat rekomendasi. Coba lagi.");
    } finally {
      setIsLoading(false);
      setLoadingMessage("");
    }
  };

  const handleConsultationSend = async () => {
    if (!consultationInput.trim() || isLoading) return;

    const userMessage = consultationInput.trim();
    setConsultationInput("");
    setConsultationMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);
    setIsLoading(true);

    try {
      const response = await roadmapConsultation(userMessage, {
        userType,
        roadmap: roadmap?.title,
      });

      setConsultationMessages((prev) => [
        ...prev,
        { role: "assistant", content: response.data.response },
      ]);
    } catch (error) {
      setConsultationMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Maaf, terjadi kesalahan. Coba lagi ya.",
        },
      ]);
      toast.error("Gagal mengirim pesan. Coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!roadmap) return;

    toast.info("Mempersiapkan PDF...");
    setIsLoading(true);

    try {
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 16;
      let y = margin;

      const clean = (text) =>
        String(text || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^\x00-\x7F]/g, "");

      const addText = (text, size = 10, weight = "normal", gap = 6) => {
        const lines = pdf.splitTextToSize(clean(text), pageWidth - margin * 2);
        const required = lines.length * (size * 0.45) + gap;
        if (y + required > pageHeight - margin) {
          pdf.addPage();
          y = margin;
        }
        pdf.setFont("helvetica", weight);
        pdf.setFontSize(size);
        pdf.text(lines, margin, y);
        y += required;
      };

      addText(roadmap.title || "H-Mate Career Roadmap", 18, "bold", 10);
      addText(roadmap.overview, 10, "normal", 8);
      addText(`Estimasi: ${roadmap.estimatedTime || roadmap.totalDuration || "-"}`, 10, "bold", 8);

      (roadmap.phases || []).forEach((phase, index) => {
        addText(`${index + 1}. ${phase.phase}`, 13, "bold", 7);
        addText(`${phase.duration || ""} - ${phase.description || ""}`, 10, "normal", 6);
        if (Array.isArray(phase.skills)) {
          addText(`Skills: ${phase.skills.join(", ")}`, 9, "normal", 6);
        }
        if (Array.isArray(phase.milestones)) {
          addText(`Milestones: ${phase.milestones.join("; ")}`, 9, "normal", 8);
        }
      });

      pdf.save(`${clean(roadmap.title || "h-mate-roadmap").replace(/\s+/g, "-").toLowerCase()}.pdf`);
      toast.success("PDF berhasil diunduh");
    } catch (error) {
      toast.error("Gagal membuat PDF");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="hm-page">
      <PageHeader currentStep={currentStep} />

      <section className="hm-container pb-24">
        {isRoadmapLoading ? (
          <RoadmapLoadingScreen
            targetRole={
              goalInput || selectedJob?.title || switchTarget || professionInput || "arah karier"
            }
            userType={userType}
          />
        ) : (
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="grid gap-4 lg:grid-cols-2"
              >
                <ChoiceCard
                  icon={GraduationCap}
                  title="Aku pelajar / fresh graduate"
                  meta="Start"
                  description="Mulai dari minat, tujuan awal, dan bidang karier yang ingin kamu validasi sebelum masuk roadmap."
                  onClick={() => handleUserTypeSelect("pelajar")}
                />
                <ChoiceCard
                  icon={Briefcase}
                  title="Aku sudah profesional"
                  meta="Level up"
                  description="Bangun jalur upgrade skill atau career switch tanpa menghapus pengalaman yang sudah kamu punya."
                  onClick={() => handleUserTypeSelect("profesional")}
                />
              </motion.div>
            )}

            {currentStep === 1 && userType === "pelajar" && hasGoal === null && (
              <motion.div
                key="student-intent"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-2"
              >
                <ChoiceCard
                  icon={Target}
                  title="Aku sudah punya target"
                  meta="Directed"
                  description="Masukkan bidang atau role impianmu, lalu H-Mate susun jalur belajar dan milestone-nya."
                  onClick={() => setHasGoal(true)}
                />
                <ChoiceCard
                  icon={Sparkles}
                  title="Bantu aku menemukan arah"
                  meta="Explore"
                  description="Ikuti tes singkat untuk membaca preferensi kerja, lalu pilih rekomendasi karier yang paling terasa cocok."
                  onClick={startMiniTest}
                />
              </motion.div>
            )}

            {currentStep === 1 && userType === "pelajar" && hasGoal === true && (
              <FieldPanel
                key="student-goal"
                eyebrow="Target karier"
                title="Tulis arah yang ingin kamu kejar."
                description="Boleh spesifik seperti Product Designer, Data Analyst, Psikolog, atau lebih luas seperti dunia kesehatan."
              >
                <div className="flex flex-col gap-3 md:flex-row">
                  <input
                    value={goalInput}
                    onChange={(event) => setGoalInput(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && handlePelajarWithGoal()}
                    placeholder="Contoh: UI/UX Designer"
                    className={`${inputField} min-h-14 flex-1`}
                  />
                  <button
                    type="button"
                    onClick={handlePelajarWithGoal}
                    disabled={!goalInput.trim() || isLoading}
                    className={`${buttonPrimary} min-h-14 px-6 disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    Buat Roadmap
                  </button>
                </div>
              </FieldPanel>
            )}

            {currentStep === 1 &&
              userType === "pelajar" &&
              hasGoal === false &&
              miniTestQuestions.length > 0 &&
              recommendedJobs.length === 0 &&
              currentQuestion && (
                <FieldPanel
                  key="mini-test"
                  eyebrow={`Pertanyaan ${currentQuestionIndex + 1} / ${miniTestQuestions.length}`}
                  title="Pilih jawaban yang paling terasa kamu."
                  description="Tidak ada jawaban benar. Ini hanya membaca pola preferensi kerja, energi, dan konteks belajar."
                >
                  <div className="hm-progress mb-6 h-2">
                    <span style={{ width: `${quizProgress}%` }} />
                  </div>
                  <h3 className="mb-5 text-2xl font-black text-[var(--hm-text)]">
                    {currentQuestion.question}
                  </h3>
                  <div className="grid gap-3">
                    {(currentQuestion.options || []).map((option) => {
                      const optionKey = getOptionKey(option);
                      const isSelected = selectedOption === optionKey;

                      return (
                        <button
                          key={optionKey}
                          type="button"
                          onClick={() => setSelectedOption(optionKey)}
                          className={`rounded-[var(--hm-radius-md)] border p-4 text-left ${
                            isSelected
                              ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.09)] text-[var(--hm-text)]"
                              : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)] text-[var(--hm-muted)] hover:border-[var(--hm-border-strong)] hover:text-[var(--hm-text)]"
                          }`}
                        >
                          <span className="font-semibold">{option.text || option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={handleMiniTestAnswer}
                    disabled={!selectedOption || isLoading}
                    className={`${buttonPrimary} mt-6 w-full px-6 disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    {currentQuestionIndex === miniTestQuestions.length - 1
                      ? "Lihat Rekomendasi"
                      : "Lanjut"}
                  </button>
                </FieldPanel>
              )}

            {currentStep === 1 &&
              userType === "pelajar" &&
              recommendedJobs.length > 0 &&
              !roadmap && (
                <motion.div
                  key="recommendations"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  className="mx-auto max-w-6xl"
                >
                  <div className="mb-8 max-w-3xl">
                    <p className="hm-kicker mb-3">Career Fit</p>
                    <h2 className="hm-display text-5xl tracking-[-0.04em]">
                      Pilih satu arah yang mau kamu jadikan artifact.
                    </h2>
                  </div>
                  <div className="grid gap-4 lg:grid-cols-3">
                    {recommendedJobs.map((job) => (
                      <motion.button
                        key={job.title}
                        type="button"
                        onClick={() => handleJobSelect(job)}
                        whileHover={{ y: -4 }}
                        className={`${cardGlass} p-5 text-left`}
                      >
                        <div className="mb-5 flex items-center justify-between">
                          <span className={badgeWarning}>
                            {job.match_score || job.matchScore || "-"}%
                          </span>
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--hm-faint)]">
                            {job.type || "career"}
                          </span>
                        </div>
                        <h3 className="text-2xl font-black text-[var(--hm-text)]">
                          {job.title}
                        </h3>
                        <p className="mt-4 leading-7 text-[var(--hm-muted)]">
                          {job.reason}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

            {currentStep === 1 && userType === "profesional" && intention === null && (
              <motion.div
                key="professional-intent"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-2"
              >
                <ChoiceCard
                  icon={Zap}
                  title="Upgrade skill di role sekarang"
                  meta="Advance"
                  description="Fokus pada kompetensi yang membuat posisi kamu lebih kuat dan lebih bernilai."
                  onClick={() => setIntention("upgrade")}
                />
                <ChoiceCard
                  icon={Map}
                  title="Career switch"
                  meta="Shift"
                  description="Gunakan pengalaman lama sebagai modal untuk masuk ke bidang baru dengan lebih terarah."
                  onClick={() => setIntention("switch")}
                />
              </motion.div>
            )}

            {currentStep === 1 && userType === "profesional" && intention === "upgrade" && (
              <FieldPanel
                key="professional-upgrade"
                eyebrow="Professional Track"
                title="Role kamu sekarang apa?"
                description="H-Mate akan menyusun jalur peningkatan skill yang masih relevan dengan posisi dan market kamu."
              >
                <div className="flex flex-col gap-3 md:flex-row">
                  <input
                    value={professionInput}
                    onChange={(event) => setProfessionInput(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && handleProfessionalUpgrade()}
                    placeholder="Contoh: Frontend Developer"
                    className={`${inputField} min-h-14 flex-1`}
                  />
                  <button
                    type="button"
                    onClick={handleProfessionalUpgrade}
                    disabled={!professionInput.trim() || isLoading}
                    className={`${buttonPrimary} min-h-14 px-6 disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    Susun Upgrade
                  </button>
                </div>
              </FieldPanel>
            )}

            {currentStep === 1 && userType === "profesional" && intention === "switch" && (
              <FieldPanel
                key="professional-switch"
                eyebrow="Career Switch"
                title="Dari mana ke mana?"
                description="Masukkan role saat ini sebagai konteks, lalu target baru yang ingin kamu capai."
              >
                <div className="grid gap-3">
                  <input
                    value={professionInput}
                    onChange={(event) => setProfessionInput(event.target.value)}
                    placeholder="Role saat ini, contoh: Sales Executive"
                    className={`${inputField} min-h-14`}
                  />
                  <div className="flex flex-col gap-3 md:flex-row">
                    <input
                      value={switchTarget}
                      onChange={(event) => setSwitchTarget(event.target.value)}
                      onKeyDown={(event) => event.key === "Enter" && handleProfessionalSwitch()}
                      placeholder="Target baru, contoh: Product Manager"
                      className={`${inputField} min-h-14 flex-1`}
                    />
                    <button
                      type="button"
                      onClick={handleProfessionalSwitch}
                      disabled={!switchTarget.trim() || isLoading}
                      className={`${buttonPrimary} min-h-14 px-6 disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      Susun Switch
                    </button>
                  </div>
                </div>
              </FieldPanel>
            )}

            {currentStep === 2 && roadmap && (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="mx-auto max-w-6xl"
              >
                <div className={`${cardGlass} p-5 md:p-8`}>
                  <RoadmapTimeline roadmap={roadmap} />
                  <div className="mt-8 flex flex-col gap-3 border-t border-[var(--hm-border)] pt-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-bold text-[var(--hm-text)]">
                        Artifact siap divalidasi.
                      </p>
                      <p className="mt-1 text-sm text-[var(--hm-muted)]">
                        Lanjut untuk dapat next steps dan sesi konsultasi berbasis roadmap ini.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      {currentRoadmapId && (
                        <Link href={`/roadmap/${currentRoadmapId}`} className={buttonSecondary}>
                          Buka Detail
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={proceedToNextSteps}
                        disabled={isLoading}
                        className={`${buttonPrimary} px-6 disabled:cursor-not-allowed disabled:opacity-40`}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {loadingMessage}
                          </>
                        ) : (
                          "Lanjut ke Coach"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="coach"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="space-y-4">
                  <div className={`${cardGlass} p-6`}>
                    <p className="hm-kicker mb-3">Recommended next steps</p>
                    <div className="space-y-3">
                      {(nextStepsData?.nextSteps || []).slice(0, 5).map((step, index) => (
                        <div key={`${step.step}-${index}`} className={`${cardSubtle} p-4`}>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <span className="text-sm font-black text-[var(--hm-text)]">
                              {step.step}
                            </span>
                            <span
                              className={
                                step.priority === "high" ? badgeWarning : badgeNeutral
                              }
                            >
                              {step.priority || "normal"}
                            </span>
                          </div>
                          {step.estimatedTime && (
                            <p className="text-sm text-[var(--hm-muted)]">
                              Estimasi: {step.estimatedTime}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                    {nextStepsData?.motivationalMessage && (
                      <div className="mt-5 rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.07)] p-4 text-sm leading-6 text-[var(--hm-muted)]">
                        {nextStepsData.motivationalMessage}
                      </div>
                    )}
                  </div>

                  <div className={`${cardGlass} p-6`}>
                    <p className="hm-kicker mb-3">Export</p>
                    <h3 className="text-xl font-black text-[var(--hm-text)]">
                      Simpan roadmap sebagai PDF.
                    </h3>
                    <button
                      type="button"
                      onClick={handleExportPDF}
                      disabled={isLoading}
                      className={`${buttonSecondary} mt-5 w-full px-5 disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      <Download className="h-4 w-4" />
                      {isLoading ? "Memproses..." : "Download PDF"}
                    </button>
                  </div>
                </div>

                <div className={`${cardGlass} flex min-h-[620px] flex-col p-5`}>
                  <div className="border-b border-[var(--hm-border)] pb-5">
                    <p className="hm-kicker mb-3">Roadmap Coach</p>
                    <h2 className="hm-display text-4xl tracking-[-0.04em]">
                      Tanya sebelum eksekusi.
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
                      Konsultasi ini memakai konteks roadmap yang baru dibuat, jadi pertanyaannya bisa lebih taktis.
                    </p>
                  </div>

                  <div className="flex-1 space-y-4 overflow-y-auto py-5">
                    {consultationMessages.length === 0 && (
                      <div className={`${cardSubtle} p-5 text-sm leading-6 text-[var(--hm-muted)]`}>
                        Mulai dari pertanyaan seperti: “fase mana yang paling
                        penting dulu?” atau “skill mana yang cocok untuk 30 hari
                        pertama?”
                      </div>
                    )}

                    {consultationMessages.map((message, index) => (
                      <div
                        key={`${message.role}-${index}`}
                        className={`flex gap-3 ${
                          message.role === "user" ? "flex-row-reverse" : ""
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                            message.role === "user"
                              ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.1)]"
                              : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)]"
                          }`}
                        >
                          {message.role === "user" ? (
                            <User className="h-4 w-4 text-[var(--hm-accent)]" />
                          ) : (
                            <Bot className="h-4 w-4 text-[var(--hm-accent-2)]" />
                          )}
                        </div>
                        <div
                          className={`max-w-[82%] rounded-[var(--hm-radius-md)] border p-4 text-sm leading-6 whitespace-pre-line ${
                            message.role === "user"
                              ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)] text-[var(--hm-text)]"
                              : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)] text-[var(--hm-muted)]"
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                    ))}

                    {isLoading && (
                      <div className="flex items-center gap-3 text-sm text-[var(--hm-muted)]">
                        <Loader2 className="h-4 w-4 animate-spin text-[var(--hm-accent)]" />
                        H-Mate sedang menyusun jawaban...
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="flex gap-3 border-t border-[var(--hm-border)] pt-4">
                    <input
                      value={consultationInput}
                      onChange={(event) => setConsultationInput(event.target.value)}
                      onKeyDown={(event) => event.key === "Enter" && handleConsultationSend()}
                      placeholder="Tanya tentang roadmap ini..."
                      disabled={isLoading}
                      className={`${inputField} min-h-12 flex-1`}
                    />
                    <button
                      type="button"
                      onClick={handleConsultationSend}
                      disabled={!consultationInput.trim() || isLoading}
                      className={`${buttonPrimary} min-h-12 px-4 disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {hasJourneyStarted && (
          <div className="mx-auto mt-10 flex max-w-3xl justify-center gap-3">
            <button type="button" onClick={resetJourney} className={`${buttonSecondary} px-4`}>
              Mulai Ulang
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
