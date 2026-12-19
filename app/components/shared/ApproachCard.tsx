
import { GraduationCap, LucideIcon } from "lucide-react";
import Image from "next/image";

interface ApproachCardProps {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  color: "orange" | "green" | "blue";
}

const colorStyles = {
  orange: "bg-brand-orange",
  green: "bg-brand-green",
  blue: "bg-brand-blue",
};

export default function ApproachCard({
  number,
  title,
  description,
  Icon,
  color,
}: ApproachCardProps) {
  return (
    <article
      className={`group relative min-h-[235px] overflow-hidden rounded-card p-6 text-ink transition-all duration-500 hover:-translate-y-2 hover:shadow-soft sm:p-7 ${colorStyles[color]}`}
    >
      {/* Decorative Line */}
      <svg
        className="pointer-events-none absolute right-3 top-5 opacity-[0.14]"
        width="120"
        height="100"
        viewBox="0 0 120 100"
        fill="none"
      >
        <path
          d="M5 35C35 0 80 5 65 42C55 67 35 75 60 90C80 102 105 77 115 60"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating Image */}
      <div className="relative z-10 mb-7 flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-white/80 bg-primary/10 shadow-sm transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
      <Icon className="h-7 w-8 text-primary" strokeWidth={1.3}/>
</div>

      <div className="relative z-10">
        <span className="mb-2 block text-[12px] font-black uppercase tracking-[0.15em] opacity-60">
          Approach {number}
        </span>

        <h3 className="text-base font-black tracking-tight">
          {title}
        </h3>

        <p className="mt-3 text-[16px] font-semibold leading-[1.6] opacity-80">
          {description}
        </p>
      </div>
    </article>
  );
}