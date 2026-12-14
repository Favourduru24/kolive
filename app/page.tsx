import BlogSection from "./components/shared/BlogSection";
import ClassroomShowcase from "./components/shared/ClassroomShowcase";
import DailySchedule from "./components/shared/DailySchedule";
import FAQ from "./components/shared/FAQ";
import Hero from "./components/shared/Hero";
import ImpactStats from "./components/shared/ImpactStats";
import OurApproach from "./components/shared/OurApproach";
import ProgramsSection from "./components/shared/ProgramsSection";
import Testimonials from "./components/shared/Testimonials";
import TrustFeatures from "./components/shared/TrustFeatures";
import VisitCTA from "./components/shared/VisitCTA";
import WhyJoyloo from "./components/shared/WhyJoyloo";


export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-surface relative">
      <Hero/>
      <ClassroomShowcase/>
      <TrustFeatures/>
      <OurApproach/>
      <ProgramsSection/>
      <DailySchedule/>
      <ImpactStats/>
      <WhyJoyloo/>
      <Testimonials/>
      <FAQ/>
      <BlogSection/>
      <VisitCTA/>
    </main>
  );
}