import type { Metadata } from "next";
import { privacyPolicy } from "@/libs/contents/legal";
import LegalPage from "./components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Ave Maria",
  description: "How Ave Maria collects, uses and protects information about children and families.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyPolicy} crumbLabel="Privacy Policy" />;
}