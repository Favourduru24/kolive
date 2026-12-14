"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import ProgramCard from "./ProgramCard";
import { programs } from "@/libs/contents/data";

type Direction = "next" | "prev" | null;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function ProgramsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>(null);

  const count = programs.length;
  const left = programs[index % count];
  const right = programs[(index + 1) % count];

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
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const go = (dir: Exclude<Direction, null>) => {
    setDirection(dir);
    setIndex((i) => (dir === "next" ? (i + 1) % count : (i - 1 + count) % count));
  };

  const swapClass =
    direction === "next" ? "program-swap-next" : direction === "prev" ? "program-swap-prev" : undefined;

  return (
    <section
      ref={sectionRef}
      id="programs"
      className={clsx(
        "programs-section relative overflow-hidden bg-[#35180D] py-16 text-white sm:py-24",
        visible && "is-visible"
      )}
    >
      <div className="section-container">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[490px]">
            <span className="programs-up eyebrow mb-5 text-brand-accent" style={delay(0)}>
              <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
              Learning Through Every Stage
            </span>

            <h2
              className="programs-up text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl"
              style={delay(120)}
            >
              We provide a complete academic journey,  providing good education across different stages of a child's academic development.
            </h2>
          </div>

          <a
            href="#contact"
            style={delay(260)}
            className="programs-up hero-shine group inline-flex w-fit items-center gap-3 rounded-full bg-brand-primary px-5 py-3 text-[11px] font-extrabold text-white transition-all hover:bg-white hover:text-ink"
          >
            Discover All Programs
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Program Cards and Image */}
        <div
          aria-live="polite"
          className="relative mx-auto grid max-w-[950px] grid-cols-1 items-center gap-5 md:grid-cols-[1fr_160px_1fr] md:gap-0"
        >
          <div className="programs-from-left" style={delay(200)}>
            <div key={`left-${index}`} className={swapClass} style={delay(0)}>
              <ProgramCard {...left} />
            </div>
          </div>

          {/* Central Image */}
          <div className="programs-image relative z-20 mx-auto h-[220px] w-[220px] md:h-[260px] md:w-[190px]">
            <Image
              src="/images/images3.jpeg"
              alt="Young child enjoying a learning activity"
              fill
              sizes="(max-width: 768px) 220px, 190px"
              className="object-cover object-center rounded-md"
            />
          </div>

          <div className="programs-from-right" style={delay(350)}>
            <div key={`right-${index}`} className={swapClass} style={delay(90)}>
              <ProgramCard {...right} />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="programs-up mt-8 flex items-center justify-end gap-2" style={delay(500)}>
          <button
            type="button"
            onClick={() => go("prev")}
            aria-label="Previous program"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-ink active:scale-90"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={() => go("next")}
            aria-label="Next program"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-white transition hover:bg-white hover:text-ink active:scale-90"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}