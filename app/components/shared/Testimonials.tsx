"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Sparkles, Star } from "lucide-react";
import clsx from "clsx";
import { testimonials } from "@/libs/contents/data";

interface TestimonialCardProps {
  name: string;
  role: string;
  initials: string;
  rating: number;
  quote: string;
}

const MAX_TILT = 7; // degrees

function TestimonialCard({ name, role, initials, rating, quote }: TestimonialCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  // Tilt and light follow the mouse. Written straight to the card's style, no React state.
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0 → 1
    const y = (e.clientY - rect.top) / rect.height; // 0 → 1

    card.style.setProperty("--ry", `${(x - 0.5) * MAX_TILT * 2}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * MAX_TILT * 2}deg`);
    card.style.setProperty("--gx", `${x * 100}%`);
    card.style.setProperty("--gy", `${y * 100}%`);
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="testimonial-tilt flex h-full flex-col rounded-lg border  border-brand-primary/20 bg-white p-5 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="mb-4 flex gap-1" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, index) => (
          <Star
            key={index}
            size={12}
            fill="currentColor"
            aria-hidden="true"
            className="testimonial-star text-brand-yellow"
            style={{ "--s": `${200 + index * 90}ms` } as CSSProperties}
          />
        ))}
      </div>

      <p className="flex-1 text-[16px] font-medium leading-[1.9] text-ink-soft">&ldquo;{quote}&rdquo;</p>

      <div className="mt-5 flex items-center gap-3 border-t border-brand-border pt-4">
        <div className="testimonial-avatar flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[16px] font-black text-ink">
          {initials}
        </div>

        <div>
          <h3 className="text-[11px] font-extrabold text-ink">{name}</h3>
          <p className="mt-0.5 text-[11px] font-medium text-ink-soft">{role}</p>
        </div>
      </div>
    </article>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const STAGGER = 140;

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={clsx("testimonials-section section-container py-20 sm:py-28", visible && "is-visible")}
    >
      <div className="mx-auto mb-12 max-w-[520px] text-center">
        <span className="testimonial-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          Parent Experiences
        </span>

        <h2
          className="testimonial-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(120)}
        >
          Honest words from parents & students who&apos;ve seen growth.
        </h2>

        <p
          className="testimonial-up mx-auto mt-4 max-w-[400px] text-[16px] font-medium leading-6 text-ink-soft"
          style={delay(240)}
        >
          Every child&apos;s journey is unique. Here&apos;s what families
          have to say about their experiences with  Gemstone Internation Academy.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, i) => (
          <div key={testimonial.name} className="testimonial-reveal h-full" style={delay(300 + i * STAGGER)}>
            <TestimonialCard {...testimonial} />
          </div>
        ))}
      </div>
    </section>
  );
}