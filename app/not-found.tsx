import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const links = [
  { label: "About", href: "/about" },
  { label: "Admission", href: "/admission" },
  { label: "Gallery", href: "/gallery" },
  { label: "Parent Resources", href: "/parent-resources" },
];

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center bg-surface py-20">
      <div className="mx-auto max-w-2xl px-5 text-center">
        {/* 4 ☺ 4 */}
        <div
          aria-hidden="true"
          className="hero-fade-up flex items-center justify-center gap-2 text-[110px] font-black leading-none tracking-[-0.06em] text-ink sm:gap-4 sm:text-[170px]"
          style={delay(0)}
        >
          <span>4</span>
          <span className="float-soft flex h-[0.78em] w-[0.78em] items-center justify-center rounded-full bg-brand-primary text-white shadow-soft">
            <svg className="hero-wiggle h-[45%] w-[45%]" viewBox="0 0 54 35" fill="none">
              <path
                className="hero-draw"
                pathLength={1}
                d="M7 16C18 30 35 30 46 10"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle className="hero-blink" style={delay(900)} cx="14" cy="8" r="3" fill="currentColor" />
              <circle className="hero-blink" style={delay(1000)} cx="37" cy="4" r="3" fill="currentColor" />
            </svg>
          </span>
          <span>4</span>
        </div>

        <h1
          className="hero-fade-up mt-8 text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          style={delay(200)}
        >
          Oops! This page went out to play.
        </h1>

        <p
          className="hero-fade-up mx-auto mt-4 max-w-[420px] text-sm font-medium leading-7 text-ink-soft"
          style={delay(320)}
        >
          We looked everywhere, under the tables and behind the toy boxes, but couldn&apos;t find the page
          you were looking for.
        </p>

        <div className="hero-fade-up mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(440)}>
          <Link href="/" className="primary-button hero-shine group">
            Back to Home
            <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link href="/admission" className="secondary-button">
            Start Admission
          </Link>
        </div>

        <nav aria-label="Helpful links" className="hero-fade-up mt-12" style={delay(560)}>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-ink-soft">Or try one of these</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-block rounded-full border border-brand-border bg-white px-4 py-2 text-[11px] font-extrabold text-ink transition hover:border-brand-primary hover:text-brand-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}