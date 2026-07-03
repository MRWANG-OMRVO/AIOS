import { render404Page } from "../pages/404.page.mjs";
import { renderAboutPage } from "../pages/about.page.mjs";
import { renderBrandPage } from "../pages/brand.page.mjs";
import { renderCompliancePage } from "../pages/compliance.page.mjs";
import { renderContactPage } from "../pages/contact.page.mjs";
import { renderDownloadsPage } from "../pages/downloads.page.mjs";
import { renderFaqPage } from "../pages/faq.page.mjs";
import { renderHelpCenterPage } from "../pages/help-center.page.mjs";
import { renderHomePage } from "../pages/home.page.mjs";
import { renderNewsPage } from "../pages/news.page.mjs";
import { renderPrivacyPolicyPage } from "../pages/privacy-policy.page.mjs";
import { renderProductDetailPage } from "../pages/product-detail.page.mjs";
import { renderProductsPage } from "../pages/products.page.mjs";
import { renderTechnologyPage } from "../pages/technology.page.mjs";
import { renderTermsOfServicePage } from "../pages/terms-of-service.page.mjs";

export const pageRegistry = {
  home: { id: "home", render: renderHomePage },
  about: { id: "about", render: renderAboutPage },
  brand: { id: "brand", render: renderBrandPage },
  products: { id: "products", render: renderProductsPage },
  productDetail: { id: "productDetail", render: renderProductDetailPage },
  technology: { id: "technology", render: renderTechnologyPage },
  compliance: { id: "compliance", render: renderCompliancePage },
  downloads: { id: "downloads", render: renderDownloadsPage },
  help: { id: "help", render: renderHelpCenterPage },
  faq: { id: "faq", render: renderFaqPage },
  news: { id: "news", render: renderNewsPage },
  contact: { id: "contact", render: renderContactPage },
  privacyPolicy: { id: "privacyPolicy", render: renderPrivacyPolicyPage },
  termsOfService: { id: "termsOfService", render: renderTermsOfServicePage },
  notFound: { id: "notFound", render: render404Page }
};
