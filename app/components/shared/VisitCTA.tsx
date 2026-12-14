"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";
import clsx from "clsx";

const heading = "Schedule a visit and see the joy of learning in action.";
const MAGNET_STRENGTH = 0.25; // how far the button follows the cursor

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function VisitCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  const words = heading.split(" ");
  const wordsStart = 350;
  const wordStep = 55;
  const afterWords = wordsStart + words.length * wordStep;

  // Entrance reveal, once.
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
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Background drift on scroll: written straight to the element's style, no React state.
  useEffect(() => {
    const frame = frameRef.current;
    const bg = bgRef.current;
    if (!frame || !bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      bg.style.translate = `0 ${Math.max(-1, Math.min(1, progress)) * 5}%`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Magnetic button: mouse only.
  const handleMagnetMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const btn = buttonRef.current;
    if (!btn || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    btn.style.setProperty("--mx", `${x * MAGNET_STRENGTH}px`);
    btn.style.setProperty("--my", `${y * MAGNET_STRENGTH}px`);
  };

  const handleMagnetLeave = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.style.setProperty("--mx", "0px");
    btn.style.setProperty("--my", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={clsx("cta-section section-container pb-16 sm:pb-24", visible && "is-visible")}
    >
      <div
        ref={frameRef}
        className="cta-frame relative isolate flex min-h-[360px] items-center overflow-hidden rounded-section px-7 py-14 sm:min-h-[440px] sm:px-14 lg:px-20"
      >
        {/* Background */}
        <div ref={bgRef} className="cta-bg absolute inset-x-0 -inset-y-[8%] -z-20">
          <Image
            src="/images/hero5.jpg"
            alt="Children enjoying their learning environment"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Overlay */}
        <div className="cta-overlay absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/15" />

        {/* Content */}
        <div className="max-w-[530px] text-white">
          <span className="cta-left eyebrow mb-6 text-white/80" style={delay(250)}>
            <span className="cta-calendar">
              <CalendarDays size={13} />
            </span>
            Come Experience Ave Maria Academy
          </span>

          <h2
            aria-label={heading}
            className="text-3xl font-black leading-[1.12] tracking-[-0.04em] sm:text-5xl"
          >
            {words.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true">
                <span className="cta-word" style={delay(wordsStart + i * wordStep)}>
                  {word}
                </span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h2>

          <p
            className="cta-left mt-5 max-w-[400px] text-xs font-medium leading-7 text-white/80 sm:text-sm"
            style={delay(afterWords + 100)}
          >
            Meet our educators, explore our learning spaces and
            discover how we can support your child&apos;s journey.
          </p>

          <div className="cta-left mt-8" style={delay(afterWords + 250)}>
            <a
              ref={buttonRef}
              href="mailto:hello@avemaria.com?subject=Schedule%20a%20Visit"
              onPointerMove={handleMagnetMove}
              onPointerLeave={handleMagnetLeave}
              className="cta-magnetic hero-shine group inline-flex items-center gap-3 rounded-full bg-brand-primary px-7 py-4 text-xs font-extrabold text-white hover:-translate-y-1 hover:bg-white hover:text-ink"
            >
              Schedule Your Visit
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}