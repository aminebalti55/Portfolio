import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("invoicebirds");

export default function ProjectPage() {
  return <CaseStudy slug="invoicebirds" />;
}
