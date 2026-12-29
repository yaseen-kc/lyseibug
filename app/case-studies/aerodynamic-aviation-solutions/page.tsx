import CaseStudyPage from "@/components/CaseStudies/CaseStudyPage";
import { CASE_STUDIES } from "@/constants/case-studies";

export default function AerodynamicAviationCaseStudy() {
  return <CaseStudyPage study={CASE_STUDIES["aerodynamic-aviation-solutions"]} />;
}
