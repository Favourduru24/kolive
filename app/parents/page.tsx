import type { Metadata } from "next";
import PageHero from "../components/shared/PageHero";
import ResourcesList from "./components/ResourcesList";

export const metadata: Metadata = {
  title: "Parent Resources |  Ave Maria",
  description: "Forms, policies, menus and guides for  Ave Maria International Academy families, all in one place.",
};

export default function ParentResourcesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Parent Resources"
        title="Everything you need, all in one place."
        description="Download forms, read our policies and find the weekly menu, term dates and guides that make school life easier."
      />
      <ResourcesList />
    </main>
  );
}