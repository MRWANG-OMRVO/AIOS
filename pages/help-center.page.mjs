import {
  renderDownloadEntrySection,
  renderFAQSection,
  renderHelpCategorySection,
  renderHelpCTASection,
  renderHelpHeroSection,
  renderShippingSection,
  renderSupportEntrySection,
  renderUsageGuideSection,
  renderWarrantySection
} from "../components/index.mjs";
import { helpContentMapping } from "../config/help-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderHelpCenterPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(helpContentMapping);

  return [
    renderHelpHeroSection(content.hero),
    renderHelpCategorySection(content.categories),
    renderFAQSection(content.faq),
    renderUsageGuideSection(content.usageGuides),
    renderShippingSection(content.shipping),
    renderWarrantySection(content.warranty),
    renderSupportEntrySection(content.supportEntry),
    renderDownloadEntrySection(content.downloadEntry),
    renderHelpCTASection(content.cta)
  ].join("");
}
