import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("compass");

export default function ProjectPage() {
  return <CaseStudy slug="compass" />;
}
