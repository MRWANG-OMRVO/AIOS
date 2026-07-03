import {
  renderProductComplianceSection,
  renderProductCTASection,
  renderProductDownloadSection,
  renderProductFAQSection,
  renderProductFeatureSection,
  renderProductGallerySection,
  renderProductHeroSection,
  renderProductIngredientSection,
  renderProductOverviewSection,
  renderProductSpecificationSection,
  renderRelatedProductsSection
} from "../components/index.mjs";
import { createProductDetailContentMapping } from "../config/product-detail-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

function getProductId(pathname = "") {
  return pathname.split("/").filter(Boolean).at(1) ?? "";
}

export async function renderProductDetailPage({ pathname } = {}) {
  const productId = getProductId(pathname);
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(
    createProductDetailContentMapping(productId),
    { productId }
  );

  return [
    renderProductHeroSection(content.hero),
    renderProductGallerySection(content.gallery),
    renderProductOverviewSection(content.overview),
    renderProductSpecificationSection(content.specifications),
    renderProductIngredientSection(content.ingredients),
    renderProductFeatureSection(content.features),
    renderProductComplianceSection(content.compliance),
    renderProductDownloadSection(content.downloads),
    renderRelatedProductsSection(content.relatedProducts),
    renderProductFAQSection(content.faq),
    renderProductCTASection(content.cta)
  ].join("");
}
