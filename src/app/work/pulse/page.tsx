import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("pulse");

export default function ProjectPage() {
  return <CaseStudy slug="pulse" />;
}
