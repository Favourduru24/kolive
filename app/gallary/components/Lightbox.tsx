"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryItem } from "@/libs/contents/data";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const total = items.length;

  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);

  // Keyboard, scroll lock and focus. No setState in this effect.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
      if (e.key === "ArrowRight") onChange((index + 1) % total);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, total, onClose, onChange]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-ink sm:right-8 sm:top-8"
      >
        <X size={18} />
      </button>

      <div
        key={item.id}
        onClick={(e) => e.stopPropagation()}
        className="lightbox-in relative h-[65vh] w-full max-w-5xl overflow-hidden rounded-section sm:h-[72vh]"
      >
        <Image src={item.src} alt={item.alt} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-contain" />
      </div>

      <div onClick={(e) => e.stopPropagation()} className="mt-5 flex w-full max-w-5xl items-center justify-between gap-4 text-white">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/60">{item.category}</span>
          <p className="mt-1 text-sm font-black sm:text-base">{item.title}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-bold text-white/60">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white hover:text-ink active:scale-90"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-white transition hover:bg-white hover:text-ink active:scale-90"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}