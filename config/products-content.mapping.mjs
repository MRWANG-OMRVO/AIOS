import { createRepositoryReference } from "../utilities/repository-reference.mjs";

const productItemReferences = [
  createRepositoryReference("productLibrary", "product.homepage.featured.001", "products-grid"),
  createRepositoryReference("productLibrary", "product.homepage.featured.002", "products-grid")
];

export const productsContentMapping = {
  hero: {
    canonicalId: "products.hero.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "products-hero")
    },
    requiredFields: ["title", "eyebrow"],
    optionalFields: ["action"],
    map({ meta }) {
      return {
        eyebrow: meta.eyebrow,
        title: meta.title,
        action: meta.action
      };
    }
  },
  categories: {
    canonicalId: "products.categories.v1",
    references: {
      items: productItemReferences
    },
    requiredFields: ["items.category"],
    optionalFields: [],
    map({ items }) {
      const categories = [...new Set(items.map((item) => item.category).filter(Boolean))];

      return {
        title: "Product Category Navigation",
        items: categories.map((category) => ({
          label: category,
          href: "/products"
        }))
      };
    }
  },
  featuredProducts: {
    canonicalId: "products.featured-products.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "products-featured"),
      items: productItemReferences
    },
    requiredFields: ["meta.title", "items.title", "items.description", "items.category"],
    optionalFields: ["meta.eyebrow", "meta.action", "items.mediaLabel"],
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
  productGrid: {
    canonicalId: "products.grid.v1",
    references: {
      items: productItemReferences
    },
    requiredFields: ["items.title", "items.description", "items.category"],
    optionalFields: ["items.mediaLabel"],
    map({ items }) {
      return {
        title: "Product Grid",
        items: items.map((item) => ({
          category: item.category,
          title: item.title,
          description: item.description,
          mediaLabel: item.mediaLabel
        }))
      };
    }
  },
  filters: {
    canonicalId: "products.filters.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "products-filters-reserved")
    },
    requiredFields: ["title"],
    optionalFields: [],
    map({ meta }) {
      return {
        title: "Product Filters",
        status: "Reserved",
        referenceLabel: meta.title
      };
    }
  },
  comparison: {
    canonicalId: "products.comparison.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "products-comparison-reserved")
    },
    requiredFields: ["title"],
    optionalFields: [],
    map({ meta }) {
      return {
        title: "Product Comparison",
        status: "Reserved",
        referenceLabel: meta.title
      };
    }
  },
  faq: {
    canonicalId: "products.faq-preview.v1",
    references: {
      productScope: createRepositoryReference("productRepository", "product.homepage.compliance.scope", "products-faq")
    },
    requiredFields: ["contextLabel"],
    optionalFields: [],
    map({ productScope }) {
      return {
        title: "FAQ Preview",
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
    canonicalId: "products.cta.v1",
    references: {
      meta: createRepositoryReference("productRepository", "product.homepage.featured.meta", "products-cta")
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
