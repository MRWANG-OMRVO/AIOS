import {
  renderFeaturedProductsSection,
  renderProductCategorySection,
  renderProductComparisonSection,
  renderProductCTASection,
  renderProductFAQSection,
  renderProductFilterSection,
  renderProductGridSection,
  renderProductHeroSection
} from "../components/index.mjs";
import { productsContentMapping } from "../config/products-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderProductsPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(productsContentMapping);

  return [
    renderProductHeroSection(content.hero),
    renderProductCategorySection(content.categories),
    renderFeaturedProductsSection(content.featuredProducts),
    renderProductGridSection(content.productGrid),
    renderProductFilterSection(content.filters),
    renderProductComparisonSection(content.comparison),
    renderProductFAQSection(content.faq),
    renderProductCTASection(content.cta)
  ].join("");
}
