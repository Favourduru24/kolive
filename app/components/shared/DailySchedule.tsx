"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Sunrise, BookOpen, Utensils, Trees } from "lucide-react";
import clsx from "clsx";
import { dailyActivities } from "@/libs/contents/data";

const icons = {
  sunrise: Sunrise,
  book: BookOpen,
  utensils: Utensils,
  trees: Trees,
};

interface ScheduleItemProps {
  time: string;
  title: string;
  description: string;
  icon: keyof typeof icons;
  active?: boolean;
}

function ScheduleItem({ time, title, description, icon, active = false }: ScheduleItemProps) {
  const Icon = icons[icon];

  return (
    <article
      className={clsx(
        "group flex items-start gap-4 rounded-xl bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-5",
        active && "-translate-y-1 shadow-soft"
      )}
    >
      <div
        className={clsx(
          "schedule-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white transition-transform duration-500 group-hover:rotate-6",
          active && "rotate-6"
        )}
      >
        <Icon size={17} strokeWidth={2} />
      </div>

      <div className="min-w-0 flex-1">
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-ink-soft">{time}</span>
        <h3 className="mt-1 text-lg font-black tracking-tight text-ink">{title}</h3>
        <p className="mt-1 text-[16px] font-medium leading-relaxed text-ink-soft">{description}</p>
      </div>
    </article>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const STAGGER = 130;

export default function DailySchedule() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Highlight the activity that crosses the middle of the screen.
  useEffect(() => {
    const items = itemRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={clsx("schedule-section section-container py-20 sm:py-28", visible && "is-visible")}
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

        {/* Left Content */}
        <div className="max-w-[400px]">
          <span className="schedule-up eyebrow mb-6 text-brand-primary" style={delay(0)}>
            <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
            A Day at  Gemstone Academy
          </span>

          <h2
            className="schedule-up text-4xl font-black leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl"
            style={delay(120)}
          >
            Where every day flows with purpose and care.
          </h2>

          <p
            className="schedule-up mt-5 max-w-[340px] text-[16px] font-medium leading-7 text-ink-soft"
            style={delay(240)}
          >
            From classroom activities to sports, events, and extracurricular programmes, students enjoy opportunities to discover their interests, build relationships, and develop skills beyond academics.
          </p>

          <a
            href="#contact"
            style={delay(360)}
            className="schedule-up hero-shine group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[11px] font-extrabold text-white transition-all hover:bg-brand-primary"
          >
            View Full Daily Schedule
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Right Schedule */}
        <div className="flex flex-col gap-3">
          {dailyActivities.map((activity, i) => (
            <div
              key={activity.title}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-index={i}
              className="schedule-reveal"
              style={delay(200 + i * STAGGER)}
            >
              <ScheduleItem {...activity} active={activeIndex === i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}