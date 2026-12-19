"use client";

import type { CSSProperties } from "react";
import { ClipboardList, CalendarDays, Smile, PartyPopper, Sparkles } from "lucide-react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";
import { admissionSteps } from "@/libs/contents/data";

const icons = [ClipboardList, CalendarDays, Smile, PartyPopper];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AdmissionSteps() {
  const { ref, inView } = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className={clsx("section-container py-20 sm:py-28", inView && "in-view")}>
      <div className="mx-auto mb-14 max-w-[560px] text-center">
        <span className="reveal-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          How Admission Works
        </span>
        <h2
          className="reveal-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(120)}
        >
          Four simple steps to joining our family.
        </h2>
      </div>

      <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* connecting line (desktop) */}
        <div
          aria-hidden="true"
          className="reveal-line absolute left-[12%] right-[12%] top-[52px] hidden border-t-2 border-dashed border-brand-primary/30 lg:block"
        />

        {admissionSteps.map((step, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={step.title} className="reveal-up relative" style={delay(250 + i * 150)}>
              <article className="group relative h-full rounded-xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="absolute right-5 top-4 text-4xl font-black tracking-tighter text-ink/5 transition-colors duration-300 group-hover:text-brand-primary/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white ring-8 ring-surface transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={20} />
                </div>
                <h3 className="text-[16px] font-black tracking-tight text-ink">{step.title}</h3>
                <p className="mt-2 text-[16px] font-medium leading-[1.9] text-ink-soft">{step.description}</p>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}