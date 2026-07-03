import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const downloadsReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.downloads", "download-center");
const mediaReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "download-media");
const brandReference = createRepositoryReference("brandRepository", "brand.homepage.technology", "download-brand-context");
const productReference = createRepositoryReference("productRepository", "product.homepage.compliance.scope", "download-product-context");
const complianceReference = createRepositoryReference("complianceReference", "compliance.homepage.summary", "download-compliance-context");

export const downloadContentMapping = {
  hero: {
    canonicalId: "download.hero.v1",
    references: {
      downloads: downloadsReference,
      media: mediaReference
    },
    requiredFields: ["downloads.title", "downloads.description", "media.label"],
    optionalFields: ["downloads.eyebrow", "media.alt"],
    map({ downloads, media }) {
      return {
        eyebrow: downloads.eyebrow,
        title: downloads.title,
        description: downloads.description,
        mediaLabel: media.label,
        mediaAlt: media.alt
      };
    }
  },
  productDocuments: {
    canonicalId: "download.product-documents.v1",
    references: {
      downloads: downloadsReference,
      productScope: productReference
    },
    requiredFields: ["downloads.items", "productScope.contextLabel"],
    optionalFields: [],
    map({ downloads, productScope }) {
      return {
        title: "Product Documents",
        description: productScope.contextLabel,
        items: downloads.items
      };
    }
  },
  complianceDocuments: {
    canonicalId: "download.compliance-documents.v1",
    references: {
      downloads: downloadsReference,
      compliance: complianceReference
    },
    requiredFields: ["downloads.items", "compliance.items"],
    optionalFields: [],
    map({ downloads, compliance }) {
      return {
        title: "Compliance Documents",
        description: compliance.title,
        items: downloads.items
      };
    }
  },
  brandAssets: {
    canonicalId: "download.brand-assets.v1",
    references: {
      downloads: downloadsReference,
      brand: brandReference
    },
    requiredFields: ["downloads.items", "brand.title"],
    optionalFields: ["brand.description"],
    map({ downloads, brand }) {
      return {
        title: "Brand Assets",
        description: brand.description,
        items: downloads.items
      };
    }
  },
  marketingMaterials: {
    canonicalId: "download.marketing-materials.v1",
    references: {
      downloads: downloadsReference,
      productScope: productReference
    },
    requiredFields: ["downloads.items", "productScope.contextLabel"],
    optionalFields: [],
    map({ downloads, productScope }) {
      return {
        title: "Marketing Materials",
        description: productScope.contextLabel,
        items: downloads.items
      };
    }
  },
  mediaResources: {
    canonicalId: "download.media-resources.v1",
    references: {
      downloads: downloadsReference,
      media: mediaReference
    },
    requiredFields: ["downloads.items", "media.label"],
    optionalFields: ["media.alt"],
    map({ downloads, media }) {
      return {
        title: "Media Resources",
        description: media.alt,
        mediaLabel: media.label,
        items: downloads.items
      };
    }
  },
  versionHistory: {
    canonicalId: "download.version-history.v1",
    references: {
      downloads: downloadsReference
    },
    requiredFields: ["items"],
    optionalFields: ["title"],
    map({ downloads }) {
      return {
        title: "Version History",
        status: "Version Mapping Placeholder",
        items: downloads.items.map((item) => ({
          title: item.title,
          type: item.type,
          href: item.href
        }))
      };
    }
  },
  faq: {
    canonicalId: "download.faq.v1",
    references: {
      productScope: productReference
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "FAQ",
        items: [
          {
            question: productScope.contextLabel,
            answer: productScope.contextLabel
          }
        ]
      };
    }
  },
  cta: {
    canonicalId: "download.cta.v1",
    references: {
      downloads: downloadsReference
    },
    requiredFields: ["title"],
    optionalFields: [],
    map({ downloads }) {
      return {
        title: downloads.title,
        action: {
          label: "Browse Downloads",
          href: "/downloads"
        }
      };
    }
  }
};
