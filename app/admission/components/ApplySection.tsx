"use client";

import type { CSSProperties } from "react";
import { Clock, Mail, Phone, Sparkles } from "lucide-react";
import clsx from "clsx";
import AdmissionForm from "./AdmissionForm";
import { useInView } from "@/hooks/useInView";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const nextSteps = [
  "We review your application within 2 working days.",
  "We call you to book a school visit.",
  "Your child joins us for a relaxed meet & play.",
  "You confirm your place and complete enrolment.",
];

export default function ApplySection() {
  const { ref, inView } = useInView<HTMLElement>(0.1);

  return (
    <section
      ref={ref}
      id="apply"
      className={clsx("section-container scroll-mt-24 py-20 sm:py-28", inView && "in-view")}
    >
      <div className="mx-auto mb-12 max-w-[560px] text-center">
        <span className="reveal-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          Application Form
        </span>
        <h2
          className="reveal-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(120)}
        >
          Start your child&apos;s  Ave Maria journey.
        </h2>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Info panel */}
        <div className="reveal-up lg:sticky lg:top-24" style={delay(200)}>
          <aside className="rounded-section bg-ink p-8 text-white sm:p-10">
            <h3 className="text-xl font-black tracking-tight">What happens next?</h3>
            <ol className="mt-6 flex flex-col gap-4">
              {nextSteps.map((item, i) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[10px] font-black">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[11px] font-medium leading-relaxed text-white/80">{item}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] font-bold text-white/80">
              <a href="tel:+000000000" className="flex items-center gap-3 transition hover:text-white">
                <Phone size={14} className="text-brand-accent" /> +000 000 0000
              </a>
              <a href="mailto:hello@avemaria.com" className="flex items-center gap-3 transition hover:text-white">
                <Mail size={14} className="text-brand-accent" /> hello@avemaria.com
              </a>
              <span className="flex items-center gap-3">
                <Clock size={14} className="text-brand-accent" /> Mon–Fri · 8:00am – 4:00pm
              </span>
            </div>
          </aside>
        </div>

        {/* Form */}
        <div className="reveal-up" style={delay(320)}>
          <AdmissionForm />
        </div>
      </div>
    </section>
  );
}