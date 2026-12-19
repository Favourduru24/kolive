"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import clsx from "clsx";
import { trustFeatures } from "@/libs/contents/data";

const STAGGER = 140;

export default function TrustFeatures() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="parents" className="section-container py-16 sm:py-20">
      <div
        ref={gridRef}
        className={clsx(
          "trust-grid grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-8",
          visible && "is-visible"
        )}
      >
        {trustFeatures.map((feature, i) =>  {
           const Icon = feature.Icon;
          return (

         
          <div
            key={feature.number}
            style={{ "--d": `${i * STAGGER}ms` } as CSSProperties}
            className="trust-item group flex flex-col items-center text-center"
          >
            {/* Avatar */}
            <div className="trust-float">
            <div className="relative z-10 mb-7 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white/80 bg-primary/10 shadow-sm transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            <Icon className="h-7 w-8 text-primary text-brand-primary" strokeWidth={1.2}/>
          </div>
            </div>

            <h3 className="text-[1rem] font-black tracking-tight text-ink">
              {feature.title}
            </h3>

            <p className="mt-2 max-w-[220px] text-[16px] font-medium leading-[1.8] text-ink-soft">
              {feature.description}
            </p>
          </div>
      )
    } )}
      </div>
    </section>
  );
}