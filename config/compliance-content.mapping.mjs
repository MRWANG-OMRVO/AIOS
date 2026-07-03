import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const complianceReference = createRepositoryReference("complianceReference", "compliance.homepage.summary", "compliance-center");
const productScopeReference = createRepositoryReference("productRepository", "product.homepage.compliance.scope", "compliance-product-scope");
const brandTechnologyReference = createRepositoryReference("brandRepository", "brand.homepage.technology", "compliance-brand-context");
const downloadAssetReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.downloads", "compliance-downloads");
const mediaAssetReference = createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "compliance-media");

export const complianceContentMapping = {
  hero: {
    canonicalId: "compliance.hero.v1",
    references: {
      compliance: complianceReference,
      asset: mediaAssetReference
    },
    requiredFields: ["compliance.title", "compliance.eyebrow", "asset.label"],
    optionalFields: ["asset.alt"],
    map({ compliance, asset }) {
      return {
        eyebrow: compliance.eyebrow,
        title: compliance.title,
        mediaLabel: asset.label,
        mediaAlt: asset.alt
      };
    }
  },
  qualityManagement: {
    canonicalId: "compliance.quality-management.v1",
    references: {
      compliance: complianceReference,
      brandTechnology: brandTechnologyReference
    },
    requiredFields: ["compliance.items", "brandTechnology.description"],
    optionalFields: ["brandTechnology.eyebrow"],
    map({ compliance, brandTechnology }) {
      return {
        eyebrow: brandTechnology.eyebrow,
        title: "Quality Management System",
        description: brandTechnology.description,
        items: compliance.items
      };
    }
  },
  laboratoryTesting: {
    canonicalId: "compliance.laboratory-testing.v1",
    references: {
      compliance: complianceReference,
      asset: mediaAssetReference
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
  certification: {
    canonicalId: "compliance.certification-center.v1",
    references: {
      compliance: complianceReference
    },
    requiredFields: ["items"],
    optionalFields: ["title"],
    map({ compliance }) {
      return {
        title: "Certification Center",
        status: "Evidence Mapping Placeholder",
        items: compliance.items
      };
    }
  },
  claimsEvidence: {
    canonicalId: "compliance.claims-evidence.v1",
    references: {
      productScope: productScopeReference,
      compliance: complianceReference
    },
    requiredFields: ["productScope.contextLabel", "compliance.items"],
    optionalFields: [],
    map({ productScope, compliance }) {
      return {
        title: "Product Claims & Evidence",
        description: productScope.contextLabel,
        items: compliance.items
      };
    }
  },
  regulatory: {
    canonicalId: "compliance.regulatory.v1",
    references: {
      compliance: complianceReference
    },
    requiredFields: ["items"],
    optionalFields: [],
    map({ compliance }) {
      return {
        title: "Regulatory Compliance",
        status: "Evidence Mapping Placeholder",
        items: compliance.items
      };
    }
  },
  downloads: {
    canonicalId: "compliance.downloads.v1",
    references: {
      downloads: downloadAssetReference
    },
    requiredFields: ["items", "title", "description"],
    optionalFields: [],
    map({ downloads }) {
      return {
        title: "SDS / COA / Test Report Downloads",
        description: downloads.description,
        items: downloads.items
      };
    }
  },
  faq: {
    canonicalId: "compliance.faq.v1",
    references: {
      productScope: productScopeReference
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
    canonicalId: "compliance.cta.v1",
    references: {
      compliance: complianceReference
    },
    requiredFields: ["title", "action"],
    optionalFields: [],
    map({ compliance }) {
      return {
        title: compliance.title,
        action: compliance.action
      };
    }
  }
};
