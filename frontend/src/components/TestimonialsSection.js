"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const fallbackTestimonials = [
  {
    name: "Siti Nurhaliza",
    role: "Siswa SMA",
    avatar: "SN",
    text: "H-Mate membantu saya menemukan passion di bidang UI/UX Design. Sekarang saya punya roadmap jelas untuk kuliah dan karier.",
    rating: 5,
  },
  {
    name: "Ahmad Rizki",
    role: "Fresh Graduate",
    avatar: "AR",
    text: "Konsultasi kariernya sangat membantu. AI-nya bisa menjawab pertanyaan saya tentang industri tech dengan detail.",
    rating: 5,
  },
  {
    name: "Putri Lestari",
    role: "Mahasiswa",
    avatar: "PL",
    text: "Roadmap kariernya lengkap. Dari skill yang harus dipelajari sampai tips interview, semuanya jadi lebih jelas.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const response = await fetch("/api/testimonials?limit=3");
        const result = await response.json();

        if (result.success) {
          setTestimonials(result.data);
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  const displayTestimonials =
    testimonials.length > 0 ? testimonials : fallbackTestimonials;

  return (
    <section className="hm-container pb-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="hm-kicker">Social proof</p>
          <h2 className="hm-display mt-3 text-4xl md:text-5xl">
            Career clarity, from real usage.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[var(--hm-muted)]">
          Feedback loop tetap menjadi bagian penting untuk membuat AI H-Mate
          semakin relevan.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {(loading ? fallbackTestimonials : displayTestimonials)
          .slice(0, 3)
          .map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id || testimonial.name || index}
              testimonial={testimonial}
              index={index}
              loading={loading}
            />
          ))}
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index, loading }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className={`hm-panel p-6 ${loading ? "animate-pulse" : ""}`}
    >
      <div className="mb-6 flex items-center justify-between">
        <Quote className="h-6 w-6 text-[var(--hm-accent)]" />
        <div className="flex gap-1">
          {Array.from({ length: testimonial.rating || 5 }).map((_, starIndex) => (
            <Star
              key={starIndex}
              className="h-4 w-4 fill-[var(--hm-accent)] text-[var(--hm-accent)]"
            />
          ))}
        </div>
      </div>

      <p className="min-h-24 text-sm leading-6 text-[var(--hm-muted)]">
        {testimonial.text}
      </p>

      <div className="mt-8 flex items-center gap-3 border-t border-[var(--hm-border)] pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border-strong)] bg-[rgba(217,255,63,0.08)] text-sm font-black text-[var(--hm-accent)]">
          {testimonial.avatar}
        </div>
        <div className="min-w-0">
          <p className="truncate font-bold">{testimonial.name}</p>
          <p className="truncate text-xs text-[var(--hm-muted)]">
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
