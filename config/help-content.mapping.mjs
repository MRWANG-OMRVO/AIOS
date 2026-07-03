import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const brandReference = createRepositoryReference("brandRepository", "brand.homepage.technology", "help-brand-context");
const productReference = createRepositoryReference("productRepository", "product.homepage.compliance.scope", "help-product-context");
const downloadsReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.downloads", "help-downloads");
const mediaReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "help-media");

export const helpContentMapping = {
  hero: {
    canonicalId: "help.hero.v1",
    references: {
      brand: brandReference,
      media: mediaReference
    },
    requiredFields: ["brand.title", "brand.description", "media.label"],
    optionalFields: ["brand.eyebrow", "media.alt"],
    map({ brand, media }) {
      return {
        eyebrow: brand.eyebrow,
        title: "Help Center",
        description: brand.description,
        mediaLabel: media.label,
        mediaAlt: media.alt
      };
    }
  },
  categories: {
    canonicalId: "help.categories.v1",
    references: {
      brand: brandReference,
      productScope: productReference,
      downloads: downloadsReference
    },
    requiredFields: ["brand.features", "productScope.contextLabel", "downloads.title"],
    optionalFields: [],
    map({ brand, productScope, downloads }) {
      return {
        title: "Help Categories",
        items: [
          ...brand.features.map((item) => ({ title: item, href: "/help" })),
          { title: productScope.contextLabel, href: "/products" },
          { title: downloads.title, href: "/downloads" }
        ]
      };
    }
  },
  faq: {
    canonicalId: "help.faq.v1",
    references: {
      productScope: productReference
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "Frequently Asked Questions",
        items: [
          {
            question: productScope.contextLabel,
            answer: productScope.contextLabel
          }
        ]
      };
    }
  },
  usageGuides: {
    canonicalId: "help.usage-guides.v1",
    references: {
      brand: brandReference
    },
    requiredFields: ["features"],
    optionalFields: [],
    map({ brand }) {
      return {
        title: "Product Usage Guides",
        status: "Help Mapping Placeholder",
        items: brand.features
      };
    }
  },
  shipping: {
    canonicalId: "help.orders-shipping.v1",
    references: {
      productScope: productReference
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "Orders & Shipping",
        status: "Help Mapping Placeholder",
        description: productScope.contextLabel
      };
    }
  },
  warranty: {
    canonicalId: "help.returns-warranty.v1",
    references: {
      productScope: productReference
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "Returns & Warranty",
        status: "Help Mapping Placeholder",
        description: productScope.contextLabel
      };
    }
  },
  supportEntry: {
    canonicalId: "help.support-entry.v1",
    references: {
      brand: brandReference
    },
    requiredFields: ["title"],
    optionalFields: ["description"],
    map({ brand }) {
      return {
        title: "Contact Support",
        description: brand.description,
        action: {
          label: "Contact",
          href: "/contact"
        }
      };
    }
  },
  downloadEntry: {
    canonicalId: "help.download-entry.v1",
    references: {
      downloads: downloadsReference
    },
    requiredFields: ["title", "description", "items"],
    optionalFields: [],
    map({ downloads }) {
      return {
        title: "Downloads Quick Access",
        description: downloads.description,
        items: downloads.items,
        action: {
          label: downloads.title,
          href: "/downloads"
        }
      };
    }
  },
  cta: {
    canonicalId: "help.cta.v1",
    references: {
      brand: brandReference
    },
    requiredFields: ["title"],
    optionalFields: [],
    map({ brand }) {
      return {
        title: brand.title,
        action: {
          label: "View Products",
          href: "/products"
        }
      };
    }
  }
};
