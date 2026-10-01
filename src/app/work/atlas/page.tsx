import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("atlas");

export default function ProjectPage() {
  return <CaseStudy slug="atlas" />;
}
