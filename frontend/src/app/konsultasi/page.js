"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Bot, Loader2, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import {
  loadConversations,
  saveConversation,
  sendConsultation,
} from "@/lib/api";

const defaultGreeting = {
  role: "assistant",
  content:
    "Halo. Aku H-Mate AI Assistant. Ceritakan situasi kariermu, skill yang sedang kamu bangun, atau keputusan yang sedang kamu timbang.",
};

const suggestedTopics = [
  {
    label: "Pilihan jurusan",
    prompt: "Aku sedang bingung memilih jurusan. Bantu aku membandingkan pilihan yang cocok dengan minat dan kondisi saat ini.",
  },
  {
    label: "Career switch",
    prompt: "Aku sedang mempertimbangkan career switch. Bantu aku menilai risiko, skill yang perlu disiapkan, dan langkah awalnya.",
  },
  {
    label: "Skill priority",
    prompt: "Aku ingin menentukan prioritas skill. Bantu aku memilih skill mana yang paling penting dipelajari lebih dulu.",
  },
  {
    label: "Interview prep",
    prompt: "Aku mau persiapan interview. Bantu aku menyusun fokus latihan dan pertanyaan yang perlu diantisipasi.",
  },
];

export default function KonsultasiPage() {
  const [messages, setMessages] = useState([defaultGreeting]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    async function hydrateConversations() {
      try {
        const result = await loadConversations();

        if (result.success && Array.isArray(result.data) && result.data.length > 0) {
          setMessages(
            result.data.map((message) => ({
              role: message.role,
              content: message.message,
            }))
          );
        } else {
          setMessages([defaultGreeting]);
        }
      } catch (error) {
        console.error("Error loading conversations:", error);
        setMessages([defaultGreeting]);
      }
    }

    hydrateConversations();
  }, [currentUser]);

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch("/api/auth/me");
      if (response.ok) {
        const data = await response.json();
        setCurrentUser(data.user);
      }
    } catch (error) {
      console.error("Error fetching current user:", error);
    }
  };

  const analyzeAndUpdateProfile = async (currentMessage, messageHistory) => {
    try {
      const response = await fetch("/api/analyze-conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentMessage,
          history: messageHistory,
        }),
      });

      if (response.ok) {
        await response.json();
      }
    } catch (error) {
      console.error("Error analyzing conversation:", error);
    }
  };

  const handleInputChange = (event) => {
    setInput(event.target.value);

    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
    }
  };

  const handleTopicSelect = (prompt) => {
    setInput(prompt);
    requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.style.height = "auto";
        inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
      }
    });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");

    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }

    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = messages.map((message) => ({
        role: message.role,
        content: message.content,
      }));

      const contextualHistory = currentUser
        ? [
            {
              role: "assistant",
              content: `[SYSTEM CONTEXT: User ini adalah ${currentUser.username}, umur ${currentUser.age} tahun. Panggil dia dengan username-nya dan sesuaikan saran karir dengan umurnya.]`,
            },
            ...history,
          ]
        : history;

      if (currentUser) {
        saveConversation("user", userMessage).catch((error) => {
          console.error("Error saving user conversation:", error);
        });
      }

      const response = await sendConsultation(userMessage, contextualHistory);
      const assistantMessage = response.data.response;
      const updatedMessages = [
        ...newMessages,
        {
          role: "assistant",
          content: assistantMessage,
        },
      ];

      setMessages(updatedMessages);

      if (currentUser) {
        saveConversation("assistant", assistantMessage).catch((error) => {
          console.error("Error saving assistant conversation:", error);
        });
      }

      analyzeAndUpdateProfile(userMessage, updatedMessages);
    } catch (error) {
      console.error("Error:", error);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Maaf, saat ini sedang terjadi kesalahan. Mohon coba lagi sesaat ya.",
        },
      ]);
      toast.error("Terjadi kesalahan");
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  return (
    <main className="hm-page hm-page-lock flex flex-col">
      <div className="border-b border-[var(--hm-border)] bg-[var(--hm-header-bg)] backdrop-blur-2xl">
        <div className="hm-container flex items-center gap-4 py-4">
          <Link href="/">
            <span className="hm-button-secondary h-10 w-10 min-h-10 p-0">
              <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
          <div>
            <p className="hm-kicker">AI coach</p>
            <h1 className="hm-display text-2xl">Konsultasi Karier</h1>
          </div>
        </div>
      </div>

      <section className="hm-container grid min-h-0 flex-1 gap-4 py-5 lg:grid-cols-[0.32fr_0.68fr]">
        <aside className="hm-panel hidden min-h-0 p-5 lg:flex lg:flex-col">
          <p className="hm-kicker">Quick prompts</p>
          <h2 className="hm-display mt-3 text-3xl">
            Mulai dari konteks yang paling dekat.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--hm-muted)]">
            Pilih salah satu untuk mengisi prompt awal, lalu edit sesuai situasimu.
          </p>
          <div className="mt-6 space-y-3">
            {suggestedTopics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => handleTopicSelect(topic.prompt)}
                className="hm-card w-full p-4 text-left text-sm font-semibold hover:border-[var(--hm-border-strong)] hover:bg-[rgba(217,255,63,0.08)]"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </aside>

        <section className="hm-panel flex min-h-0 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
            <AnimatePresence mode="popLayout">
              {messages.map((message, index) => (
                <ChatMessage key={`${message.role}-${index}`} message={message} />
              ))}
            </AnimatePresence>

            {isLoading && (
              <div className="flex items-center gap-3 text-sm text-[var(--hm-muted)]">
                <span className="flex h-9 w-9 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-muted)]">
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--hm-accent)]" />
                </span>
                Sedang berpikir...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--hm-border)] bg-[var(--hm-surface-strong)] p-4"
          >
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Tulis situasi karier, skill, atau keputusan yang ingin dibahas..."
                className="hm-input min-h-12 max-h-48 flex-1 resize-none px-4 py-3 placeholder:text-[var(--hm-faint)]"
                rows={1}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="hm-button h-12 w-12 min-h-12 p-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
            <p className="mt-3 text-center text-xs text-[var(--hm-faint)]">
              Enter untuk mengirim, Shift+Enter untuk baris baru
            </p>
          </form>
        </section>
      </section>
    </main>
  );
}

function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--hm-radius-md)] border ${
          isUser
            ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]"
            : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)]"
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4 text-[var(--hm-accent)]" />
        ) : (
          <Bot className="h-4 w-4 text-[var(--hm-accent-2)]" />
        )}
      </div>
      <div
        className={`max-w-[86%] rounded-[var(--hm-radius-lg)] border px-4 py-3 ${
          isUser
            ? "border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)]"
            : "border-[var(--hm-border)] bg-[var(--hm-surface-muted)]"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
        ) : (
          <div className="prose max-w-none text-sm">
            <ReactMarkdown
              components={{
                p: ({ node, ...props }) => (
                  <p className="mb-3 leading-6 text-[var(--hm-muted)] last:mb-0" {...props} />
                ),
                strong: ({ node, ...props }) => (
                  <strong className="font-bold text-[var(--hm-text)]" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul className="ml-5 list-disc space-y-2 text-[var(--hm-muted)]" {...props} />
                ),
                ol: ({ node, ...props }) => (
                  <ol className="ml-5 list-decimal space-y-2 text-[var(--hm-muted)]" {...props} />
                ),
                code: ({ node, ...props }) => (
                  <code
                    className="rounded border border-[var(--hm-border)] bg-[rgba(16,24,17,0.08)] px-1.5 py-0.5 text-[var(--hm-accent-2)]"
                    {...props}
                  />
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  );
}
