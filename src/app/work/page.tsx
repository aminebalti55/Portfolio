import type { Metadata } from "next";
import { WorkGallery } from "@/components/work/WorkGallery";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore client platforms and independent products by Amine Balti. Fleet operations, billing, marketplaces, and more—through the decisions and engineering behind each build.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkGallery />;
}
