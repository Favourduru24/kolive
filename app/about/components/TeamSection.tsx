"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";
import { team } from "@/libs/contents/data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function TeamSection() {
  const { ref, inView } = useInView<HTMLElement>(0.15);

  return (
    <section ref={ref} className={clsx("section-container py-20 sm:py-28", inView && "in-view")}>
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-[480px]">
          <span className="reveal-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
            <span className="approach-sparkle">
              <Sparkles size={13} />
            </span>
            Meet Our Team
          </span>
          <h2
            className="reveal-up text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
            style={delay(120)}
          >
            Caring educators who make every day special.
          </h2>
        </div>
        <p className="reveal-up max-w-[320px] text-[16px] font-medium leading-6 text-ink-soft" style={delay(220)}>
          Our qualified, background-checked team brings warmth, patience and years of early-years
          experience to every classroom.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <div key={member.name} className="reveal-up" style={delay(250 + i * 130)}>
            <article className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-muted">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-[14px] font-medium leading-relaxed text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {member.bio}
                </p>
              </div>
              <h3 className="mt-4 text-sm font-black tracking-tight text-ink">{member.name}</h3>
              <p className="mt-0.5 text-[12px] font-bold text-brand-primary">{member.role}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}