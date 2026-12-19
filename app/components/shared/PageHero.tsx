import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  const words = title.split(" ");
  const afterTitle = 250 + words.length * 60;

  return (
    <section className="relative overflow-hidden bg-surface pb-12 pt-16 sm:pb-16 sm:pt-24">
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <div className="hero-fade-up eyebrow mb-5 text-brand-primary" style={delay(80)}>
          <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
          {eyebrow}
        </div>

        <h1
          aria-label={title}
          className="mx-auto max-w-[760px] text-[34px] font-black leading-[1.08] tracking-[-0.045em] text-ink sm:text-[48px] lg:text-[56px]"
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} aria-hidden="true">
              <span className="hero-word" style={delay(250 + i * 60)}>{word}</span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h1>

        <p
          className="hero-fade-up mx-auto mt-6 max-w-[570px] text-[18px] font-medium leading-7 text-ink-soft"
          style={delay(afterTitle + 100)}
        >
          {description}
        </p>

        {children && (
          <div
            className="hero-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
            style={delay(afterTitle + 250)}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}