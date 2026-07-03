import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const primaryProductReference = createRepositoryReference("productLibrary", "product.homepage.featured.001", "product-detail-primary");
const relatedProductReferences = [
  createRepositoryReference("productLibrary", "product.homepage.featured.002", "product-detail-related")
];

export function createProductDetailContentMapping(productId) {
  return {
    hero: {
      canonicalId: "product-detail.hero.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference
      },
      requiredFields: ["title", "category", "description"],
      optionalFields: ["mediaLabel"],
      map({ product }, context) {
        return {
          eyebrow: product.category,
          title: product.title,
          description: product.description,
          mediaLabel: product.mediaLabel,
          canonicalProductId: context.productId
        };
      }
    },
    gallery: {
      canonicalId: "product-detail.gallery.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference,
        asset: createRepositoryReference("digitalAssetLibrary", "asset.homepage.hero.visual", "product-detail-gallery")
      },
      requiredFields: ["asset.label", "asset.alt"],
      optionalFields: ["product.mediaLabel"],
      map({ product, asset }) {
        return {
          title: "Product Gallery",
          items: [
            {
              label: product.mediaLabel ?? asset.label,
              alt: asset.alt
            }
          ]
        };
      }
    },
    overview: {
      canonicalId: "product-detail.overview.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference
      },
      requiredFields: ["title", "description"],
      optionalFields: ["category"],
      map({ product }) {
        return {
          title: "Product Overview",
          heading: product.title,
          description: product.description,
          category: product.category
        };
      }
    },
    specifications: {
      canonicalId: "product-detail.specifications.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference
      },
      requiredFields: ["title", "category"],
      optionalFields: [],
      map({ product }) {
        return {
          title: "Product Specifications",
          items: [
            { label: "Canonical Product", value: product.title },
            { label: "Category", value: product.category }
          ]
        };
      }
    },
    ingredients: {
      canonicalId: "product-detail.ingredients-materials.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference
      },
      requiredFields: ["title"],
      optionalFields: ["category"],
      map({ product }) {
        return {
          title: "Ingredients / Materials",
          status: "Mapping Placeholder",
          referenceLabel: product.title,
          adapterMode: product.category
        };
      }
    },
    features: {
      canonicalId: "product-detail.features-benefits.v1",
      canonicalProductVersion: "v1",
      references: {
        product: primaryProductReference
      },
      requiredFields: ["description"],
      optionalFields: ["title"],
      map({ product }) {
        return {
          title: "Features & Benefits",
          items: [
            product.description
          ]
        };
      }
    },
    compliance: {
      canonicalId: "product-detail.compliance.v1",
      canonicalProductVersion: "v1",
      references: {
        compliance: createRepositoryReference("complianceReference", "compliance.homepage.summary", "product-detail-compliance")
      },
      requiredFields: ["items"],
      optionalFields: ["title", "eyebrow"],
      map({ compliance }) {
        return {
          eyebrow: compliance.eyebrow,
          title: compliance.title,
          items: compliance.items
        };
      }
    },
    downloads: {
      canonicalId: "product-detail.downloads.v1",
      canonicalProductVersion: "v1",
      references: {
        downloads: createRepositoryReference("digitalAssetLibrary", "asset.homepage.downloads", "product-detail-downloads")
      },
      requiredFields: ["items"],
      optionalFields: ["title", "description"],
      map({ downloads }) {
        return {
          title: downloads.title,
          description: downloads.description,
          items: downloads.items
        };
      }
    },
    relatedProducts: {
      canonicalId: "product-detail.related-products.v1",
      canonicalProductVersion: "v1",
      references: {
        items: relatedProductReferences
      },
      requiredFields: ["items.title", "items.description", "items.category"],
      optionalFields: ["items.mediaLabel"],
      map({ items }) {
        return {
          title: "Related Products",
          items: items.map((item) => ({
            category: item.category,
            title: item.title,
            description: item.description,
            mediaLabel: item.mediaLabel
          }))
        };
      }
    },
    faq: {
      canonicalId: "product-detail.faq.v1",
      canonicalProductVersion: "v1",
      references: {
        productScope: createRepositoryReference("productRepository", "product.homepage.compliance.scope", "product-detail-faq")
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
      canonicalId: "product-detail.cta.v1",
      canonicalProductVersion: "v1",
      references: {
        meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "product-detail-cta")
      },
      requiredFields: ["title"],
      optionalFields: ["action"],
      map({ meta }) {
        return {
          title: meta.title,
          action: meta.action
        };
      }
    }
  };
}
