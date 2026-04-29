"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import {
  buttonPrimaryGradient,
  cardGlass,
  cardSubtle,
  inputField,
} from "@/lib/uiStyles";

export default function AiRatingSection({ userId, profileId }) {
  const [isAccurate, setIsAccurate] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!profileId) {
      toast.error("Profile belum tersedia untuk diberi feedback");
      return;
    }

    if (isAccurate === null) {
      toast.error("Pilih apakah analisis AI akurat atau tidak");
      return;
    }

    if (!feedbackText.trim() || feedbackText.trim().length < 10) {
      toast.error("Tulis alasan feedback minimal 10 karakter");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          profileId,
          isAccurate,
          feedbackReason: feedbackText.trim(),
          rating: isAccurate ? 5 : 2,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Gagal mengirim feedback");
      }

      toast.success("Feedback berhasil disimpan");
      setIsAccurate(null);
      setFeedbackText("");
    } catch (error) {
      console.error("Error:", error);
      toast.error(error.message || "Gagal mengirim feedback");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-4 ${cardGlass} p-6`}
    >
      <div className="mb-6">
        <p className="hm-kicker">Feedback loop</p>
        <h3 className="hm-display mt-2 text-3xl">
          Bantu H-Mate lebih presisi
        </h3>
        <p className="mt-2 text-sm leading-6 text-[var(--hm-muted)]">
          Apakah analisis AI ini akurat untukmu? Feedback kamu membantu sistem
          membaca arah karier dengan lebih tajam.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <AccuracyButton
          active={isAccurate === true}
          label="Akurat"
          description="Sesuai dengan diri saya"
          icon={ThumbsUp}
          tone="success"
          onClick={() => setIsAccurate(true)}
        />
        <AccuracyButton
          active={isAccurate === false}
          label="Tidak Akurat"
          description="Kurang sesuai dengan saya"
          icon={ThumbsDown}
          tone="danger"
          onClick={() => setIsAccurate(false)}
        />
      </div>

      {isAccurate !== null && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-6 overflow-hidden"
        >
          <label className="mb-3 block text-sm font-semibold text-[var(--hm-muted)]">
            {isAccurate
              ? "Apa yang membuat analisis ini akurat?"
              : "Apa yang kurang sesuai dari analisis ini?"}
          </label>
          <textarea
            value={feedbackText}
            onChange={(event) => setFeedbackText(event.target.value)}
            placeholder="Tulis feedback singkat minimal 10 karakter..."
            rows={5}
            className={`${inputField} resize-none p-4`}
          />
          <p className="mt-2 text-xs text-[var(--hm-faint)]">
            Minimal 10 karakter
          </p>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || feedbackText.trim().length < 10}
            className={`mt-5 w-full px-5 py-3 ${buttonPrimaryGradient} disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? "Mengirim..." : "Kirim Feedback"}
          </button>
        </motion.div>
      )}
    </motion.section>
  );
}

function AccuracyButton({ active, label, description, icon: Icon, tone, onClick }) {
  const activeClass =
    tone === "success"
      ? "border-[rgba(97,240,164,0.42)] bg-[rgba(97,240,164,0.09)] text-[var(--hm-success)]"
      : "border-[rgba(255,93,93,0.42)] bg-[rgba(255,93,93,0.09)] text-[var(--hm-danger)]";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[var(--hm-radius-md)] border p-5 text-left ${
        active ? activeClass : `${cardSubtle} text-[var(--hm-muted)]`
      }`}
    >
      <Icon className="h-5 w-5" />
      <p className="mt-5 text-lg font-bold">{label}</p>
      <p className="mt-1 text-sm text-[var(--hm-muted)]">{description}</p>
    </button>
  );
}
