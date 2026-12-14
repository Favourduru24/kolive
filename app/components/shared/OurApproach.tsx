"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import clsx from "clsx";
import { approaches } from "@/libs/contents/data";
import ApproachCard from "./ApproachCard";

const heading =
  "We want every student to have access to an environment that encourages them to succeed through a feeling of support, inspiration, and empowerment. Our strategy revolves around good teaching, experience, and personal growth.";

const cardTilt = ["-4deg", "3deg", "-2deg"];
const STAGGER = 160;

export default function OurApproach() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [introVisible, setIntroVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);

  const words = heading.split(" ");

  // Reveal the eyebrow and the cards once, each when it scrolls into view.
  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === section) setIntroVisible(true);
          if (entry.target === cards) setCardsVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    observer.observe(cards);
    return () => observer.disconnect();
  }, []);

  // Scroll-linked word reveal: writes the --p variable straight to the heading, no React state.
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the heading's top is at 85% of the screen, 1 when it reaches 35%.
      const p = (vh * 0.85 - rect.top) / (vh * 0.5);
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, p))));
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className={clsx("approach-section section-container pb-24 pt-12 sm:pb-32", introVisible && "is-visible")}
    >
      {/* Section Introduction */}
      <div className="mx-auto max-w-[650px] text-center">
        <div className="approach-eyebrow eyebrow mb-5 text-brand-primary">
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          Our Approach to Education
        </div>

        <h2
          ref={headingRef}
          aria-label={heading}
          style={{ "--n": words.length + 1 } as CSSProperties}
          className="text-[25px] font-black leading-[1.2] tracking-[-0.035em] text-ink sm:text-[34px]"
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} aria-hidden="true">
              <span className="approach-word" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h2>
      </div>

      {/* Cards */}
      <div
        ref={cardsRef}
        className={clsx(
          "approach-cards mx-auto mt-12 grid max-w-[900px] grid-cols-1 items-center gap-5 sm:grid-cols-3 sm:gap-4",
          cardsVisible && "is-visible"
        )}
      >
        {approaches.map((approach, index) => (
          <div
            key={approach.number}
            className={index === 1 ? "sm:translate-y-8" : index === 2 ? "sm:-translate-y-2" : ""}
          >
            <div
              className="approach-reveal"
              style={{ "--d": `${index * STAGGER}ms`, "--r": cardTilt[index % cardTilt.length] } as CSSProperties}
            >
              <div className="approach-float">
                <ApproachCard {...approach} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}