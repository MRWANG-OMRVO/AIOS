import {
  renderCertificationSection,
  renderClaimsEvidenceSection,
  renderComplianceCTASection,
  renderComplianceDownloadSection,
  renderComplianceFAQSection,
  renderComplianceHeroSection,
  renderLaboratoryTestingSection,
  renderQualityManagementSection,
  renderRegulatorySection
} from "../components/index.mjs";
import { complianceContentMapping } from "../config/compliance-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderCompliancePage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(complianceContentMapping);

  return [
    renderComplianceHeroSection(content.hero),
    renderQualityManagementSection(content.qualityManagement),
    renderLaboratoryTestingSection(content.laboratoryTesting),
    renderCertificationSection(content.certification),
    renderClaimsEvidenceSection(content.claimsEvidence),
    renderRegulatorySection(content.regulatory),
    renderComplianceDownloadSection(content.downloads),
    renderComplianceFAQSection(content.faq),
    renderComplianceCTASection(content.cta)
  ].join("");
}
