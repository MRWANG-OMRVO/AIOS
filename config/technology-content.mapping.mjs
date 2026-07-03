import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const technologyReference = createRepositoryReference("brandRepository", "brand.homepage.technology", "technology-center");
const productScopeReference = createRepositoryReference("productRepository", "product.homepage.compliance.scope", "technology-product-scope");
const complianceReference = createRepositoryReference("complianceReference", "compliance.homepage.summary", "technology-compliance");
const assetReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "technology-media");

export const technologyContentMapping = {
  hero: {
    canonicalId: "technology.hero.v1",
    references: {
      technology: technologyReference,
      asset: assetReference
    },
    requiredFields: ["technology.title", "technology.description", "asset.label"],
    optionalFields: ["technology.eyebrow", "technology.mediaLabel"],
    map({ technology, asset }) {
      return {
        eyebrow: technology.eyebrow,
        title: technology.title,
        description: technology.description,
        mediaLabel: technology.mediaLabel ?? asset.label
      };
    }
  },
  coreOverview: {
    canonicalId: "technology.core-overview.v1",
    references: {
      technology: technologyReference
    },
    requiredFields: ["title", "description", "features"],
    optionalFields: ["eyebrow"],
    map({ technology }) {
      return {
        eyebrow: technology.eyebrow,
        title: "Core Technology Overview",
        heading: technology.title,
        description: technology.description,
        items: technology.features
      };
    }
  },
  platform: {
    canonicalId: "technology.platform.v1",
    references: {
      technology: technologyReference,
      productScope: productScopeReference
    },
    requiredFields: ["technology.features", "productScope.contextLabel"],
    optionalFields: [],
    map({ technology, productScope }) {
      return {
        title: "Technology Platform",
        description: productScope.contextLabel,
        items: technology.features
      };
    }
  },
  manufacturingProcess: {
    canonicalId: "technology.manufacturing-process.v1",
    references: {
      technology: technologyReference
    },
    requiredFields: ["features"],
    optionalFields: [],
    map({ technology }) {
      return {
        title: "Manufacturing Process",
        status: "Mapping Placeholder",
        items: technology.features
      };
    }
  },
  qualityAssurance: {
    canonicalId: "technology.quality-assurance.v1",
    references: {
      compliance: complianceReference
    },
    requiredFields: ["items"],
    optionalFields: ["title"],
    map({ compliance }) {
      return {
        title: "Quality Assurance",
        heading: compliance.title,
        items: compliance.items
      };
    }
  },
  laboratoryTesting: {
    canonicalId: "technology.laboratory-testing.v1",
    references: {
      compliance: complianceReference,
      asset: assetReference
    },
    requiredFields: ["compliance.items", "asset.label"],
    optionalFields: ["asset.alt"],
    map({ compliance, asset }) {
      return {
        title: "Laboratory Testing",
        mediaLabel: asset.label,
        mediaAlt: asset.alt,
        items: compliance.items
      };
    }
  },
  innovationTimeline: {
    canonicalId: "technology.innovation-timeline.v1",
    references: {
      technology: technologyReference
    },
    requiredFields: ["title"],
    optionalFields: ["features"],
    map({ technology }) {
      return {
        title: "Innovation Timeline",
        status: "Mapping Placeholder",
        referenceLabel: technology.title
      };
    }
  },
  faq: {
    canonicalId: "technology.faq.v1",
    references: {
      productScope: productScopeReference
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "Technology FAQ",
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
    canonicalId: "technology.cta.v1",
    references: {
      technology: technologyReference
    },
    requiredFields: ["title"],
    optionalFields: [],
    map({ technology }) {
      return {
        title: technology.title,
        action: {
          label: "View Products",
          href: "/products"
        }
      };
    }
  }
};
