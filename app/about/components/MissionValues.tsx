"use client";

import type { CSSProperties } from "react";
import { Target, Eye, ShieldCheck, Lightbulb, Heart, Palette, Users, Handshake, Sparkles } from "lucide-react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";
import { coreValues, ValueIcon } from "@/libs/contents/data";

const valueIcons: Record<ValueIcon, typeof Heart> = {
  safety: ShieldCheck,
  curiosity: Lightbulb,
  kindness: Heart,
  creativity: Palette,
  inclusion: Users,
  partnership: Handshake,
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function MissionValues() {
  const { ref, inView } = useInView<HTMLElement>(0.1);

  return (
    <section ref={ref} className={clsx("section-container py-20 sm:py-28", inView && "in-view")}>
      {/* Mission & Vision */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="reveal-up" style={delay(0)}>
          <article className="group relative h-full overflow-hidden rounded-section bg-brand-primary p-8 text-white sm:p-10">
            <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-12">
              <Target size={22} />
            </span>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Our Mission
          </h2>
          <p className="mt-4 text-[16px] font-medium leading-7 text-white/85">
            To provide quality education in a nurturing environment that inspires academic excellence, builds strong character, and empowers every student to discover and fulfil their potential.
          </p>
          </article>
        </div>

        <div className="reveal-up" style={delay(150)}>
          <article className="group relative h-full overflow-hidden rounded-section bg-[#35180D] p-8 text-white sm:p-10">
            <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-brand-accent transition-transform duration-300 group-hover:rotate-12">
              <Eye size={22} />
            </span>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              Our Vision
            </h2>
            <p className="mt-4 text-[16px] font-medium leading-7 text-white/80">
              To raise confident, knowledgeable, and responsible individuals equipped with the values, skills, and vision to become leaders and make meaningful contributions to society.
            </p>
          </article>
        </div>
      </div>

      {/* Values */}
      <div className="mx-auto mb-12 mt-24 max-w-[560px] text-center">
        <span className="reveal-up eyebrow mb-5 text-brand-primary" style={delay(200)}>
          <span className="approach-sparkle">
            <Sparkles size={13} />
          </span>
          What We Believe
        </span>
        <h2
          className="reveal-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(300)}
        >
          The values behind every little moment.
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreValues.map((value, i) => {
          const Icon = valueIcons[value.icon];
          return (
            <div key={value.title} className="reveal-up" style={delay(400 + i * 90)}>
              <article className="group flex h-full items-start gap-4 rounded-xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="text-[1rem] font-black tracking-tight text-ink">{value.title}</h3>
                  <p className="mt-1.5 text-[16px] font-medium leading-[1.9] text-ink-soft">{value.description}</p>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}