import type { Metadata } from "next";
import { HireExperience } from "@/components/hire/HireExperience";

export const metadata: Metadata = {
  title: "Work with Amine",
  description: "Work directly with Amine Balti to build a new product, improve an existing platform, or untangle a difficult workflow. Remote product engineering from Tunis.",
  alternates: { canonical: "/hire" },
};

export default function HirePage() {
  return <HireExperience />;
}
