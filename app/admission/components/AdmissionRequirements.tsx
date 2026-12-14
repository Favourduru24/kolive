"use client";

import type { CSSProperties } from "react";
import { Check, Clock } from "lucide-react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";
import { admissionRequirements, ageGroups } from "@/libs/contents/data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AdmissionRequirements() {
  const { ref, inView } = useInView<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      className={clsx("relative overflow-hidden bg-[#35180D] py-16 text-white sm:py-24", inView && "in-view")}
    >
      <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Requirements */}
        <div>
          <span className="reveal-up eyebrow mb-5 text-brand-accent" style={delay(0)}>
            <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
            Requirements
          </span>
          <h2
            className="reveal-up text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl"
            style={delay(120)}
          >
            Everything you need to get started.
          </h2>
          <p className="reveal-up mt-4 max-w-[420px] text-xs font-medium leading-6 text-white/70" style={delay(220)}>
            Bring these documents along to your enrolment meeting. Don&apos;t worry if something&apos;s
            missing. We&apos;ll help you sort it out.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {admissionRequirements.map((req, i) => (
              <li key={req} className="reveal-up" style={delay(300 + i * 80)}>
                <div className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 transition hover:bg-white/10">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-[14px] font-bold leading-snug">{req}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Age groups */}
        <div className="flex flex-col gap-4">
          <span className="reveal-up text-[10px] font-extrabold uppercase tracking-widest text-white/60" style={delay(150)}>
            Age groups & sessions
          </span>
          {ageGroups.map((group, i) => (
            <div key={group.name} className="reveal-up" style={delay(250 + i * 140)}>
              <article className="rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-black tracking-tight">{group.name}</h3>
                  <span className="rounded-full bg-brand-primary px-3 py-1 text-[10px] font-extrabold">{group.ages}</span>
                </div>
                <p className="mt-2 text-[14px] font-medium leading-[1.8] text-white/70">{group.description}</p>
                <p className="mt-4 flex items-center gap-2 text-[11px] font-bold text-white/60">
                  <Clock size={13} /> {group.schedule}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}