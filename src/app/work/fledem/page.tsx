import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("fledem");

export default function ProjectPage() {
  return <CaseStudy slug="fledem" />;
}
