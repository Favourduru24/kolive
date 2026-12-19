
import { impactStats } from "@/libs/contents/data";
import Image from "next/image";

export default function ImpactStats() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">

      {/* Background Image */}
      <Image
        src="/images/hero2.jpg"
        alt="Children learning together in a classroom"
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-ink/65" />

      <div className="section-container text-white">

        {/* Heading */}
        <div className="max-w-[480px]">

          <span className="eyebrow mb-5 text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
            Our Impact
          </span>

          <h2 className="text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl">
          A Legacy of Learning. A Future of Possibilities.
          </h2>

          <p className="mt-4 max-w-[380px] text-[16px] font-medium leading-6 text-white/75">
          Our commitment to quality education is reflected in the milestones we achieve, the students we nurture, and the community we continue to build.
          </p>

        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-8 md:grid-cols-4 md:gap-8">

          {impactStats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-4xl font-black tracking-tight sm:text-5xl">
                {stat.value}
              </h3>

              <p className="mt-3 text-sm font-extrabold text-white">
                {stat.label}
              </p>

              <p className="mt-2 max-w-[180px] text-[18px] font-medium leading-relaxed text-white/65">
                {stat.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
