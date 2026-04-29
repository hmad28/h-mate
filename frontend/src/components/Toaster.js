"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "@/context/ThemeContext";

export function Toaster() {
  const { theme } = useTheme();

  return (
    <Sonner
      position="top-right"
      theme={theme}
      toastOptions={{
        style: {
          background: "var(--toast-bg, rgba(255, 255, 255, 0.96))",
          border: "1px solid var(--toast-border, rgba(97, 125, 0, 0.22))",
          color: "var(--toast-text, #11170f)",
          backdropFilter: "blur(12px)",
        },
        className: "sonner-toast",
        classNames: {
          toast: "border-[var(--toast-border)] bg-[var(--toast-bg)] text-[var(--hm-text)]",
          title: "text-[var(--hm-text)]",
          description: "text-[var(--hm-muted)]",
          actionButton: "bg-[var(--hm-accent-bright)] text-[#12170b]",
          cancelButton: "bg-[var(--hm-bg-soft)] text-[var(--hm-muted)]",
          closeButton:
            "bg-[var(--hm-bg-soft)] text-[var(--hm-muted)] hover:bg-[rgba(23,34,20,0.08)]",
        },
      }}
    />
  );
}
