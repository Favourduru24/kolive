"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CalendarDays, Printer } from "lucide-react";
import clsx from "clsx";
import type { LegalDoc } from "@/libs/contents/legal";
import PageHero from "@/app/components/shared/PageHero";

interface LegalPageProps {
  doc: LegalDoc;
  crumbLabel: string;
  callout?: ReactNode;
}

export default function LegalPage({ doc, crumbLabel, callout }: LegalPageProps) {
  const [active, setActive] = useState(doc.sections[0]?.id ?? "");

  // Highlight the section being read. setState only inside the observer callback.
  useEffect(() => {
    const els = doc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [doc.sections]);

  return (
    <main>
      <PageHero
        eyebrow={doc.eyebrow}
        title={doc.title}
        description={doc.description}
      />

      <section className="section-container pb-20 sm:pb-28">
        <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          {/* Table of contents */}
          <nav aria-label="On this page" className="reveal-item hidden lg:sticky lg:top-28 lg:block">
            <p className="mb-4 text-[10px] font-extrabold uppercase tracking-widest text-ink-soft">On this page</p>
            <ul className="flex flex-col border-l border-brand-border">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={clsx(
                      "-ml-px block border-l-2 py-2 pl-4 text-[11px] font-bold transition-colors",
                      active === s.id
                        ? "border-brand-primary text-brand-primary"
                        : "border-transparent text-ink-soft hover:text-ink"
                    )}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <article className="reveal-item rounded-section bg-white p-6 sm:p-10" style={{ animationDelay: "150ms" }}>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-[11px] font-extrabold text-ink">
                <CalendarDays size={13} /> Last updated: {doc.updated}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 text-[11px] font-extrabold text-brand-primary transition hover:text-ink"
              >
                <Printer size={14} /> Print / Save PDF
              </button>
            </div>

            {callout && <div className="mb-10">{callout}</div>}

            <div className="flex flex-col gap-10">
              {doc.sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="flex items-baseline gap-3 text-lg font-black tracking-tight text-ink sm:text-xl">
                    <span className="text-xs font-black text-brand-primary">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h2>
                  {s.body.map((p) => (
                    <p key={p} className="mt-3 text-[13px] font-medium leading-7 text-ink-soft">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-3 flex flex-col gap-2">
                      {s.list.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[13px] font-medium leading-6 text-ink-soft">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}