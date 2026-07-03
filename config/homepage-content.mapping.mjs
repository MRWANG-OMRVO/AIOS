import { createRepositoryReference } from "../utilities/repository-reference.mjs";

export const homepageContentMapping = {
  hero: {
    canonicalId: "homepage.hero.v1",
    references: {
      content: createRepositoryReference("brandLibrary", "brand.homepage.hero", "hero-content"),
      asset: createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "hero-media")
    },
    requiredFields: ["content.eyebrow", "content.title", "content.description", "asset.label", "asset.alt"],
    optionalFields: ["content.primaryAction", "content.secondaryAction"],
    map({ content, asset }) {
      return {
        content: {
          eyebrow: content.eyebrow,
          title: content.title,
          description: content.description,
          primaryAction: content.primaryAction,
          secondaryAction: content.secondaryAction
        },
        asset: {
          label: asset.label,
          alt: asset.alt
        }
      };
    }
  },
  brand: {
    canonicalId: "homepage.brand.v1",
    references: {
      introduction: createRepositoryReference("brandLibrary", "brand.homepage.introduction", "brand-section")
    },
    requiredFields: ["eyebrow", "title", "description", "metrics"],
    optionalFields: [],
    map({ introduction }) {
      return {
        eyebrow: introduction.eyebrow,
        title: introduction.title,
        description: introduction.description,
        metrics: introduction.metrics
      };
    }
  },
  featuredProducts: {
    canonicalId: "homepage.featured-products.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "product-section"),
      items: [
        createRepositoryReference("productLibrary", "product.homepage.featured.001", "product-card"),
        createRepositoryReference("productLibrary", "product.homepage.featured.002", "product-card")
      ]
    },
    requiredFields: ["meta.eyebrow", "meta.title", "items.category", "items.title", "items.description"],
    optionalFields: ["meta.action", "items.mediaLabel"],
    map({ meta, items }) {
      return {
        meta: {
          eyebrow: meta.eyebrow,
          title: meta.title,
          action: meta.action
        },
        items: items.map((item) => ({
          category: item.category,
          title: item.title,
          description: item.description,
          mediaLabel: item.mediaLabel
        }))
      };
    }
  },
  technology: {
    canonicalId: "homepage.technology.v1",
    references: {
      technology: createRepositoryReference("brandRepository", "brand.homepage.technology", "technology-section")
    },
    requiredFields: ["eyebrow", "title", "description", "features"],
    optionalFields: ["mediaLabel"],
    map({ technology }) {
      return {
        eyebrow: technology.eyebrow,
        title: technology.title,
        description: technology.description,
        mediaLabel: technology.mediaLabel,
        features: technology.features
      };
    }
  },
  compliance: {
    canonicalId: "homepage.compliance.v1",
    references: {
      productScope: createRepositoryReference("productRepository", "product.homepage.compliance.scope", "compliance-product-scope"),
      compliance: createRepositoryReference("complianceReference", "compliance.homepage.summary", "compliance-section")
    },
    requiredFields: ["eyebrow", "title", "items", "productScope.contextLabel"],
    optionalFields: ["action"],
    map({ productScope, compliance }) {
      return {
        eyebrow: compliance.eyebrow,
        title: compliance.title,
        action: compliance.action,
        productScope: {
          contextLabel: productScope.contextLabel
        },
        items: compliance.items
      };
    }
  },
  downloads: {
    canonicalId: "homepage.download-preview.v1",
    references: {
      downloads: createRepositoryReference("digitalAssetLibrary", "asset.homepage.downloads", "download-section")
    },
    requiredFields: ["eyebrow", "title", "description", "items"],
    optionalFields: [],
    map({ downloads }) {
      return {
        eyebrow: downloads.eyebrow,
        title: downloads.title,
        description: downloads.description,
        items: downloads.items
      };
    }
  }
};
