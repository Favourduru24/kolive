import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const heading = "Where every child's potential becomes a brighter future.";

/** Sets the animation delay for one element. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  const words = heading.split(" ");
  const textStart = 250;
  const wordStep = 60;
  const afterHeading = textStart + words.length * wordStep;

  return (
    <section className="relative overflow-hidden bg-surface pb-12 pt-16 sm:pb-16 sm:pt-24">
      <div className="relative mx-auto max-w-4xl px-5 text-center">

        {/* Decorative Smile */}
        <div
          className="hero-fade-up absolute -left-1 top-0 hidden -rotate-12 text-brand-green md:block"
          style={delay(400)}
        >
          <svg className="hero-wiggle" width="54" height="35" viewBox="0 0 54 35" fill="none" aria-hidden="true">
            <path
              className="hero-draw"
              pathLength={1}
              d="M7 16C18 30 35 30 46 10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle className="hero-blink" style={delay(1300)} cx="14" cy="8" r="2.5" fill="currentColor" />
            <circle className="hero-blink" style={delay(1400)} cx="37" cy="4" r="2.5" fill="currentColor" />
          </svg>
        </div>

        {/* Top Right Image */}
        <div
          className="hero-pop-float absolute -right-2 top-0 hidden h-24 w-24 rotate-6 overflow-hidden rounded-[24px] border-4 border-white shadow-soft md:block"
          style={delay(600)}
        >
          <Image
            src="/images/images1.jpeg"
            alt="Happy child"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        {/* Eyebrow */}
        <div className="hero-fade-up eyebrow mb-5 text-brand-primary" style={delay(0)}>
          <span className="hero-ping h-1.5 w-1.5 rounded-full bg-brand-primary" />
          Welcome to Ave Maria
        </div>

        {/* Main Heading */}
        <h1
          aria-label={heading}
          className="mx-auto max-w-[760px] text-[38px] font-black leading-[1.08] tracking-[-0.045em] text-ink sm:text-[54px] lg:text-[66px]"
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} aria-hidden="true">
              <span className="hero-word" style={delay(textStart + i * wordStep)}>
                {word}
              </span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h1>

        {/* Supporting text */}
        <p
          className="hero-fade-up mx-auto mt-6 max-w-[570px] text-[13px] font-medium leading-7 text-ink-soft sm:text-[14px]"
          style={delay(afterHeading + 100)}
        >
          We providel experie an enriching educationance that inspires curiosity, nurtures individual talents, builds strong character, and equips every student with the knowledge and confidence to thrive.
        </p>

        {/* CTA */}
        <div
          className="hero-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
          style={delay(afterHeading + 250)}
        >
          <a href="#contact" className="primary-button hero-shine group">
            Join Our Family
            <ArrowRight
              size={14}
              className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <a href="#programs" className="secondary-button">
            View Programs
          </a>
        </div>

        {/* Bottom Left Decorative Image */}
        <div
          className="hero-pop-float absolute -bottom-7 -left-2 hidden h-24 w-24 -rotate-6 overflow-hidden rounded-[28px] border-4 border-white shadow-soft md:block"
          style={delay(800)}
        >
          <Image
            src="/images/images1.jpeg"
            alt="Children learning together"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}