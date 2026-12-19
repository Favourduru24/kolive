
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProgramCardProps {
  number: string;
  age: string;
  title: string;
  description: string;
  activities: string;
  href: string;
}

export default function ProgramCard({
  number,
  age,
  title,
  description,
  activities,
  href,
}: ProgramCardProps) {
  return (
    <article className="relative z-10 flex min-h-[245px] flex-col rounded-card bg-surface-white p-5 shadow-soft sm:p-6">

      <div className="flex items-center justify-between">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-ink-soft">
          Program {number}
        </span>

        <span className="rounded-full bg-surface-muted px-3 py-1 text-[10px] font-bold text-ink">
          {age}
        </span>
      </div>

      <h3 className="mt-5 max-w-[220px] text-xl font-black leading-tight tracking-tight text-ink">
        {title}
      </h3>

      <p className="mt-3 text-[16px] font-medium leading-[1.8] text-ink-soft">
        {description}
      </p>

      <p className="mt-3 text-[12px] font-bold text-ink">
        {activities}
      </p>

      <div className="mt-auto pt-5">
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-[12px] font-extrabold text-ink transition-colors hover:text-brand-primary"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-muted">
            <ArrowUpRight size={13} />
          </span>
          Explore Program
        </Link>
      </div>

    </article>
  );
}
