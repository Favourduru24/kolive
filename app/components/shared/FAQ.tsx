"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import clsx from "clsx";
import { faqs } from "@/libs/contents/data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const STAGGER = 90;

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
      id="faq"
      className={clsx("faq-section section-container py-20 sm:py-28", visible && "is-visible")}
    >
      <div className="mx-auto max-w-[700px]">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="faq-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
            <span className="approach-sparkle">
              <Sparkles size={13} />
            </span>
            Frequently Asked Questions
          </span>

          <h2
            className="faq-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
            style={delay(120)}
          >
            Clear answers to help you feel confident.
          </h2>

          <p className="faq-up mt-4 text-[14px] font-medium leading-6 text-ink-soft" style={delay(240)}>
            Find helpful information about  Ave Maria Academy, our programs
            and what your child&apos;s experience will look like.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={faq.question}
                style={delay(300 + index * STAGGER)}
                className={clsx(
                  "faq-up overflow-hidden rounded-xl border bg-white transition-colors duration-300",
                  isOpen ? "border-brand-primary/20" : "border-brand-primary/20"
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <span className="text-[15px] font-extrabold leading-relaxed text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {faq.question}
                  </span>

                  <span
                    className={clsx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer",
                      isOpen ? "faq-icon-open rotate-180 bg-brand-primary text-white" : "bg-surface-muted text-ink"
                    )}
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={clsx(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p
                      className={clsx(
                        "faq-answer px-5 pb-5 text-[14px] font-medium leading-[1.9] text-ink-soft",
                        isOpen && "is-open"
                      )}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}