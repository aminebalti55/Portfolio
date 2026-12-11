import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { WorkPage } from "@/components/work/WorkPage";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Eleven projects by Med Amine Balti: seven built for clients, four of his own. Fleet tracking, invoicing, marketplaces and more.",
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
