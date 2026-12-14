import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import OurStory from "./components/OurStory";
import MissionValues from "./components/MissionValues";
import TrustFeatures from "../components/shared/TrustFeatures";
import TeamSection from "./components/TeamSection";
import Testimonials from "../components/shared/Testimonials";
import VisitCTA from "../components/shared/VisitCTA";


export const metadata: Metadata = {
  title: "About Us | Ave Maria",
  description: "Meet Ave Maria: our story, mission, values and the caring educators behind every joyful day.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Ave Maria"
        title="Growing curious, confident and kind little humans."
        description="We're a community of educators and families who believe the early years should be full of play, care and discovery. Here's who we are and what we stand for."
      >
        <a href="/admission" className="primary-button hero-shine group">
          Start Admission
          <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
        <a href="#contact" className="secondary-button">
          Schedule a Visit
        </a>
      </PageHero>

      <OurStory />
      <MissionValues />
      <TrustFeatures />
      <TeamSection />
      <Testimonials />
      <VisitCTA />
    </main>
  );
}