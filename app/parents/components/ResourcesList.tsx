"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Download,
  FileText,
  MessageCircle,
  Search,
  Shirt,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import clsx from "clsx";
import { ParentResource, parentResources, resourceCategories, ResourceCategory } from "@/libs/contents/legal";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const categoryIcon: Record<ParentResource["category"], typeof FileText> = {
  Forms: FileText,
  Policies: ShieldCheck,
  Menus: Utensils,
  Guides: BookOpen,
};

const quickLinks = [
  { label: "Term dates", href: "/resources/term-dates.pdf", icon: CalendarDays },
  { label: "Weekly menu", href: "/resources/weekly-menu.pdf", icon: Utensils },
  { label: "Uniform guide", href: "/resources/uniform-guide.pdf", icon: Shirt },
  { label: "Safeguarding", href: "/safeguarding", icon: ShieldCheck },
];

export default function ResourcesList() {
  const [category, setCategory] = useState<ResourceCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parentResources.filter(
      (r) =>
        (category === "All" || r.category === category) &&
        (q === "" || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q))
    );
  }, [category, query]);

  return (
    <section className="section-container pb-20 sm:pb-28">
      {/* Quick links */}
      <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {quickLinks.map(({ label, href, icon: Icon }, i) => (
          <div key={label} className="reveal-item" style={delay(i * 90)}>
            <Link
              href={href}
              className="group flex h-full items-center gap-3 rounded-xl bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white transition-transform duration-300 group-hover:rotate-6">
                <Icon size={17} />
              </span>
              <span className="text-[1.2rem] font-black text-ink">{label}</span>
            </Link>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="reveal-item mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" style={delay(300)}>
        <div className="flex flex-wrap gap-2">
          {resourceCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={clsx(
                "rounded-full px-4 py-2.5 text-[11px] font-extrabold transition-all duration-300",
                category === c
                  ? "bg-brand-primary text-white shadow-soft"
                  : "border border-brand-border bg-white text-ink hover:border-brand-primary hover:text-brand-primary"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="relative w-full lg:w-72">
          <span className="sr-only">Search resources</span>
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search resources"
            className="w-full rounded-full border border-brand-border bg-white py-3 pl-10 pr-4 text-xs font-medium text-ink outline-none transition focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          />
        </label>
      </div>

      {/* List: remounts on filter change so rows animate in again */}
      <div key={`${category}-${query}`} className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <p className="reveal-item rounded-xl bg-white p-10 text-center text-xs font-medium text-ink-soft">
            No resources match your search.
          </p>
        )}

        {filtered.map((r, i) => {
          const Icon = categoryIcon[r.category];
          return (
            <div key={r.title} className="reveal-item" style={delay(i * 50)}>
              <article className="group flex flex-col gap-4 rounded-xl bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:flex-row sm:items-center sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-brand-primary">
                  <Icon size={19} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-black tracking-tight text-ink">{r.title}</h3>
                    <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-ink-soft">
                      {r.category}
                    </span>
                  </div>
                  <p className="mt-1 text-[16px] font-medium leading-relaxed text-ink-soft">{r.description}</p>
                </div>

                {r.download ? (
                  <a
                    href={r.href}
                    download
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink px-4 py-2.5 text-[11px] font-extrabold text-white transition hover:bg-brand-primary sm:self-auto"
                  >
                    <Download size={13} /> {r.meta}
                  </a>
                ) : (
                  <Link
                    href={r.href}
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand-border px-4 py-2.5 text-[11px] font-extrabold text-ink transition hover:border-brand-primary hover:text-brand-primary sm:self-auto"
                  >
                    Read <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </article>
            </div>
          );
        })}
      </div>

      {/* Help box */}
      <div className="reveal-item mt-14 flex flex-col items-start justify-between gap-5 rounded-section bg-[#35180D] p-8 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <h2 className="text-xl font-black tracking-tight sm:text-2xl">Can&apos;t find what you need?</h2>
          <p className="mt-2 text-[1rem] font-medium text-white/70">Our office team is happy to help with any form or question.</p>
        </div>
        <a href="mailto:hello@gemstone.com" className="primary-button hero-shine group shrink-0">
          <MessageCircle size={14} className="mr-2" /> Contact the Office
        </a>
      </div>
    </section>
  );
}