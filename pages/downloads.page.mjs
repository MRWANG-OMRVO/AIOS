import {
  renderBrandAssetSection,
  renderComplianceDocumentSection,
  renderDownloadCTASection,
  renderDownloadFAQSection,
  renderDownloadHeroSection,
  renderMarketingMaterialSection,
  renderMediaResourceSection,
  renderProductDocumentSection,
  renderVersionHistorySection
} from "../components/index.mjs";
import { downloadContentMapping } from "../config/download-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderDownloadsPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(downloadContentMapping);

  return [
    renderDownloadHeroSection(content.hero),
    renderProductDocumentSection(content.productDocuments),
    renderComplianceDocumentSection(content.complianceDocuments),
    renderBrandAssetSection(content.brandAssets),
    renderMarketingMaterialSection(content.marketingMaterials),
    renderMediaResourceSection(content.mediaResources),
    renderVersionHistorySection(content.versionHistory),
    renderDownloadFAQSection(content.faq),
    renderDownloadCTASection(content.cta)
  ].join("");
}
