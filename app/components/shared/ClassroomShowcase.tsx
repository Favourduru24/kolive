"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

export default function ClassroomShowcase() {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Reveal once when the frame scrolls into view.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Parallax: writes straight to the element's style, no React state.
  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      // -1 when the frame is entering at the bottom, 0 in the centre, 1 when leaving at the top.
      const progress = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      media.style.translate = `0 ${clamped * 5}%`;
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
    <section id="gallery" className="section-container">
      <div
        ref={frameRef}
        className={clsx(
          "showcase-frame relative h-[300px] overflow-hidden rounded-section sm:h-[420px] lg:h-[540px]",
          visible && "is-visible"
        )}
      >
        <div ref={mediaRef} className="showcase-media absolute inset-x-0 -inset-y-[2%]"> 
          {/* -inset-y-[8%] */}
          <Image
            src="/images/hero2.jpeg"
            alt="Children learning and playing together in a classroom"
            fill
            priority
            sizes="100vw"
            className="object-cove object-center transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>

        {/* Subtle overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
      </div>
    </section>
  );
}