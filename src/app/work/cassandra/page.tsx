import { CaseStudy, caseMetadata } from "@/components/work/CaseStudy";

export const metadata = caseMetadata("cassandra");

export default function ProjectPage() {
  return <CaseStudy slug="cassandra" />;
}
