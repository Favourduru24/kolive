"use client";

import { useCallback, useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import clsx from "clsx";
import Lightbox from "./Lightbox";
import { useInView } from "@/hooks/useInView";
import { galleryCategories, GalleryCategory, galleryItems } from "@/libs/contents/data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function GalleryGrid() {
  const { ref, inView } = useInView<HTMLElement>(0.05);
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (category === "All" ? galleryItems : galleryItems.filter((g) => g.category === category)),
    [category]
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        galleryCategories.map((c) => [c, c === "All" ? galleryItems.length : galleryItems.filter((g) => g.category === c).length])
      ) as Record<GalleryCategory, number>,
    []
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const change = useCallback((i: number) => setOpenIndex(i), []);

  return (
    <section ref={ref} className={clsx("section-container pb-20 sm:pb-28", inView && "in-view")}>
      {/* Filters */}
      <div className="reveal-up mb-10 flex flex-wrap justify-center gap-2" style={delay(0)}>
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={clsx(
              "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-extrabold transition-all duration-300",
              category === c
                ? "bg-brand-primary text-white shadow-soft"
                : "border border-brand-border bg-white text-ink hover:border-brand-primary hover:text-brand-primary"
            )}
          >
            {c}
            <span className={clsx("rounded-full px-1.5 text-[10px]", category === c ? "bg-white/20" : "bg-surface-muted")}>
              {counts[c]}
            </span>
          </button>
        ))}
      </div>

      {/* Masonry grid: remounts per category so items animate in again */}
      <div key={category} className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <div key={item.id} className="reveal-item mb-4 break-inside-avoid" style={delay(i * 70)}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open photo: ${item.title}`}
              className={clsx("group relative block w-full overflow-hidden rounded-xl bg-surface-muted", item.ratio)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-left text-white opacity-0 translate-y-3 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/75">{item.category}</span>
                  <p className="mt-1 text-sm font-black">{item.title}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                  <Expand size={15} />
                </span>
              </div>
            </button>
          </div>
        ))}
      </div>

      {openIndex !== null && <Lightbox items={items} index={openIndex} onClose={close} onChange={change} />}
    </section>
  );
}