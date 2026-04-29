"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--hm-border)] bg-[var(--hm-header-bg)]">
      <div className="hm-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="hm-display text-lg">H-Mate</p>
          <p className="mt-1 text-sm text-[var(--hm-muted)]">
            Career growth system for focused learners.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-[var(--hm-muted)] sm:flex-row sm:items-center">
          <span>© {currentYear} H-Mate</span>
          <Link
            href="https://www.hammad.biz.id/"
            target="_blank"
            className="inline-flex items-center gap-1 font-semibold text-[var(--hm-text)] hover:text-[var(--hm-accent)]"
          >
            Hammad
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
