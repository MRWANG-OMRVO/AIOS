import {
  renderAnnouncementBar,
  renderHero,
  renderBrand,
  renderFeaturedProducts,
  renderTechnology,
  renderCompliance,
  renderBlogPreview,
  renderDownloadPreview,
  renderFAQPreview,
  renderNewsletter
} from "../components/index.mjs";
import { homepageContentMapping } from "../config/homepage-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderHomePage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(homepageContentMapping);

  return [
    renderAnnouncementBar(),
    renderHero(content.hero),
    renderBrand(content.brand),
    renderFeaturedProducts(content.featuredProducts),
    renderTechnology(content.technology),
    renderCompliance(content.compliance),
    renderBlogPreview(),
    renderDownloadPreview(content.downloads),
    renderFAQPreview(),
    renderNewsletter()
  ].join("");
}
