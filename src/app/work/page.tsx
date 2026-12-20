import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { WorkPage } from "@/components/work/WorkPage";

export const metadata: Metadata = {
  title: "Work: Web Apps, SaaS and Websites",
  description: "Twelve projects by Med Amine Balti: fleet tracking, invoicing, a car marketplace, restaurant HR software, a health wearables brand and multilingual websites, built for clients and as his own products.",
  alternates: { canonical: "/work" },
};

export default function Page() {
  return (
    <>
      <Header />
      <WorkPage />
      <StartProject />
      <Footer />
    </>
  );
}
