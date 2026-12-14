"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Sparkles, Check } from "lucide-react";
import clsx from "clsx";
import { joylooBenefits } from "@/libs/contents/data";

interface BenefitItemProps {
  title: string;
  description: string;
}

function BenefitItem({ title, description }: BenefitItemProps) {
  return (
    <article className="group rounded-xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
      <div className="why-check mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white group-hover:scale-110 group-hover:-rotate-6">
        <Check size={15} strokeWidth={3} />
      </div>

      <h3 className="text-sm font-black leading-snug tracking-tight text-ink">{title}</h3>

      <p className="mt-2 text-[10px] font-medium leading-[1.8] text-ink-soft">{description}</p>
    </article>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function WhyJoyloo() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const leftBenefits = joylooBenefits.slice(0, 2);
  const rightBenefits = joylooBenefits.slice(2, 4);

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
      className={clsx("why-section section-container py-20 sm:py-28", visible && "is-visible")}
    >
      {/* Heading */}
      <div className="mb-12 text-center">
        <span className="why-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          Why Families Choose Us
        </span>

        <h2
          className="why-up mx-auto max-w-[510px] text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(120)}
        >
          Because your child deserves the best care.
        </h2>
      </div>

      {/* Benefits Layout */}
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_0.95fr_1fr] md:gap-5">

        {/* Left Benefits */}
        <div className="flex flex-col gap-4">
          {leftBenefits.map((benefit, i) => (
            <div key={benefit.title} className="why-from-left" style={delay(250 + i * 160)}>
              <BenefitItem {...benefit} />
            </div>
          ))}
        </div>

        {/* Central Image */}
        <div className="relative min-h-[320px] overflow-hidden rounded-card sm:min-h-[400px]">
          <div className="why-image absolute inset-0">
            <Image
              src="/images/hero4.jpeg"
              alt="Happy educator engaging with children"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Image Caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/50 to-transparent p-6">
            <span
              className="why-caption block text-[10px] font-extrabold uppercase tracking-widest text-white/80"
              style={delay(1100)}
            >
              The Ave Maria Difference
            </span>
            <p className="why-caption mt-1 text-lg font-black text-white" style={delay(1250)}>
              Every child matters.
            </p>
          </div>
        </div>

        {/* Right Benefits */}
        <div className="flex flex-col gap-4">
          {rightBenefits.map((benefit, i) => (
            <div key={benefit.title} className="why-from-right" style={delay(250 + i * 160)}>
              <BenefitItem {...benefit} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}