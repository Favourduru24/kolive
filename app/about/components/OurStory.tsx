"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import clsx from "clsx";
import CountUp from "./CountUp";
import { useInView } from "@/hooks/useInView";
import { aboutStats } from "@/libs/contents/data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function OurStory() {
  const { ref, inView } = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className={clsx("section-container py-20 sm:py-28", inView && "in-view")}>
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Image collage */}
        <div className="relative mx-auto w-full max-w-[520px] pb-10 pr-6">
          <div className="reveal-scale relative aspect-[4/5] overflow-hidden rounded-section" style={delay(100)}>
            <Image
              src="/images/images4.jpeg"
              alt="Children learning together at  Gemstone Academy"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="reveal-scale absolute -bottom-2 right-0 w-[42%]" style={delay(450)}>
            <div className="relative aspect-square rotate-3 overflow-hidden rounded-[24px] border-4 border-white shadow-soft">
              <Image src="/images/images3.jpeg" alt="Child enjoying an activity" fill sizes="220px" className="object-cover" />
            </div>
          </div>

          <div className="reveal-up absolute -left-3 top-10 sm:-left-6" style={delay(650)}>
            <div className="float-soft flex items-center gap-3 rounded-xl bg-brand-primary px-4 py-3 text-white shadow-soft">
              <Heart size={18} fill="currentColor" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Est.</p>
                <p className="text-lg font-black leading-none">2014</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text + stats */}
        <div>
          <span className="reveal-up eyebrow mb-6 text-brand-primary" style={delay(0)}>
            <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
            Our Story
          </span>

          <h2
            className="reveal-up text-4xl font-black leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl"
            style={delay(120)}
          >
            A school with a big heart.
          </h2>

          <p className="reveal-up mt-5 text-[16px] font-medium leading-8 text-ink-soft" style={delay(240)}>
Gemstone believes every child deserves quality education, strong values, and an environment to discover their potential. We are a learning community committed to raising confident, knowledgeable, and responsible future leaders.

From Nursery through Primary to Secondary, we combine academic excellence, practical learning, and character development to prepare every student for a successful future.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {aboutStats.map((stat, i) => (
              <div key={stat.label} className="reveal-up" style={delay(400 + i * 110)}>
                <div className="rounded-xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <dd className="text-3xl font-black tracking-tight text-brand-primary sm:text-4xl">
                    <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} start={inView} />
                  </dd>
                  <dt className="mt-1 text-[11px] font-bold text-ink-soft">{stat.label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  );
}