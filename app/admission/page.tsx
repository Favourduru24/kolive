import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import AdmissionSteps from "./components/AdmissionSteps";
import AdmissionRequirements from "./components/AdmissionRequirements";
import ApplySection from "./components/ApplySection";
import FAQ from "../components/shared/FAQ";
import VisitCTA from "../components/shared/VisitCTA";

export const metadata: Metadata = {
  title: "Admission | Ave Maria",
  description: "Apply to Ave Maria in four simple steps. Admissions are open for children aged 1–6.",
};

export default function AdmissionPage() {
  return (
    <main>
      <PageHero
        eyebrow="Admissions Open"
        title="A warm welcome starts with a simple step."
        description="Joining Ave Maria is easy. Apply online, visit our school and let your child discover a place where they feel safe, loved and ready to learn."
      >
        <a href="#apply" className="primary-button hero-shine group">
          Apply Now
          <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
        <a href="#contact" className="secondary-button">
          Schedule a Visit
        </a>
      </PageHero>

      <AdmissionSteps />
      <AdmissionRequirements />
      <ApplySection />
      <FAQ />
      <VisitCTA />
    </main>
  );
}