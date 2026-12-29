import CaseStudyPage from "@/components/CaseStudies/CaseStudyPage";
import { CASE_STUDIES } from "@/constants/case-studies";

export default function SSMPolyCaseStudy() {
  return <CaseStudyPage study={CASE_STUDIES["ssmpoly"]} />;
}
