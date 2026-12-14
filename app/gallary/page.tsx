import type { Metadata } from "next";
import PageHero from "../components/shared/PageHero";
import GalleryGrid from "./components/GalleryGrid";
import VisitCTA from "../components/shared/VisitCTA";

export const metadata: Metadata = {
  title: "Gallery | Ave Maria",
  description: "A peek inside Ave Maria: classrooms, outdoor play, arts and crafts, and special events.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Life at Ave Maria"
        title="Little moments that make big memories."
        description="Take a peek inside our classrooms, play spaces and celebrations, where every day is filled with curiosity, laughter and learning."
      />
      <GalleryGrid />
      <VisitCTA />
    </main>
  );
}