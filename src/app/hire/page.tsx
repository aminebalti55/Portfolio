import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { Hire } from "@/components/hire/Hire";

export const metadata: Metadata = {
  title: "Hire a Full-Stack Developer",
  description: "Tell Med Amine Balti what you want to build. A 20-minute call, then a written plan with the scope and the cost. Remote from Tunis, working with Europe and the US.",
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
