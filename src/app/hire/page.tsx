import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { Hire } from "@/components/hire/Hire";

export const metadata: Metadata = {
  title: "Work with Amine",
  description: "Tell Med Amine Balti what you want to build. Remote product engineering from Tunis, with EU and US overlap.",
  alternates: { canonical: "/hire" },
};

export default function Page() {
  return (
    <>
      <Header />
      <Hire />
      <StartProject />
      <Footer />
    </>
  );
}
