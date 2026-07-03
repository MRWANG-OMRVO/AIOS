import { createRepositoryReference } from "../utilities/repository-reference.mjs";

export const brandContentMapping = {
  story: {
    canonicalId: "brand.story.v1",
    references: {
      introduction: createRepositoryReference("brandLibrary", "brand.homepage.introduction", "brand-story")
    },
    requiredFields: ["title", "description"],
    optionalFields: ["eyebrow"],
    map({ introduction }) {
      return {
        eyebrow: introduction.eyebrow,
        title: introduction.title,
        description: introduction.description
      };
    }
  },
  philosophy: {
    canonicalId: "brand.philosophy.v1",
    references: {
      technology: createRepositoryReference("brandRepository", "brand.homepage.technology", "brand-philosophy")
    },
    requiredFields: ["title", "description", "features"],
    optionalFields: ["eyebrow"],
    map({ technology }) {
      return {
        eyebrow: technology.eyebrow,
        title: technology.title,
        description: technology.description,
        items: technology.features
      };
    }
  },
  promise: {
    canonicalId: "brand.promise.v1",
    references: {
      hero: createRepositoryReference("brandLibrary", "brand.homepage.hero", "brand-promise")
    },
    requiredFields: ["title", "description"],
    optionalFields: ["eyebrow"],
    map({ hero }) {
      return {
        eyebrow: hero.eyebrow,
        title: hero.title,
        description: hero.description
      };
    }
  },
  identity: {
    canonicalId: "brand.identity.v1",
    references: {
      identity: createRepositoryReference("brandLibrary", "brand.homepage.identity", "brand-identity")
    },
    requiredFields: ["displayName", "footerSummary"],
    optionalFields: [],
    map({ identity }) {
      return {
        title: identity.displayName,
        description: identity.footerSummary
      };
    }
  },
  standards: {
    canonicalId: "brand.standards.v1",
    references: {
      identity: createRepositoryReference("brandLibrary", "brand.homepage.identity", "brand-standards-placeholder")
    },
    requiredFields: ["displayName"],
    optionalFields: [],
    map({ identity }) {
      return {
        title: "Brand Standards",
        status: "Placeholder",
        referenceLabel: identity.displayName
      };
    }
  }
};
