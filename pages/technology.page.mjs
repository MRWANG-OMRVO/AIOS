import {
  renderCoreTechnologySection,
  renderInnovationTimelineSection,
  renderLaboratoryTestingSection,
  renderManufacturingProcessSection,
  renderQualityAssuranceSection,
  renderTechnologyCTASection,
  renderTechnologyFAQSection,
  renderTechnologyHeroSection,
  renderTechnologyPlatformSection
} from "../components/index.mjs";
import { technologyContentMapping } from "../config/technology-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderTechnologyPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(technologyContentMapping);

  return [
    renderTechnologyHeroSection(content.hero),
    renderCoreTechnologySection(content.coreOverview),
    renderTechnologyPlatformSection(content.platform),
    renderManufacturingProcessSection(content.manufacturingProcess),
    renderQualityAssuranceSection(content.qualityAssurance),
    renderLaboratoryTestingSection(content.laboratoryTesting),
    renderInnovationTimelineSection(content.innovationTimeline),
    renderTechnologyFAQSection(content.faq),
    renderTechnologyCTASection(content.cta)
  ].join("");
}
