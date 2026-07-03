import { createRepositoryReference } from "../utilities/repository-reference.mjs";

export const aboutContentMapping = {
  companyIntroduction: {
    canonicalId: "about.company-introduction.v1",
    references: {
      introduction: createRepositoryReference("brandLibrary", "brand.homepage.introduction", "about-company-introduction")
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
  mission: {
    canonicalId: "about.mission.v1",
    references: {
      hero: createRepositoryReference("brandLibrary", "brand.homepage.hero", "about-mission")
    },
    requiredFields: ["description"],
    optionalFields: ["title"],
    map({ hero }) {
      return {
        label: "Mission",
        title: hero.title,
        description: hero.description
      };
    }
  },
  vision: {
    canonicalId: "about.vision.v1",
    references: {
      identity: createRepositoryReference("brandLibrary", "brand.homepage.identity", "about-vision")
    },
    requiredFields: ["footerSummary"],
    optionalFields: ["displayName"],
    map({ identity }) {
      return {
        label: "Vision",
        title: identity.displayName,
        description: identity.footerSummary
      };
    }
  },
  values: {
    canonicalId: "about.values.v1",
    references: {
      technology: createRepositoryReference("brandRepository", "brand.homepage.technology", "about-values")
    },
    requiredFields: ["features"],
    optionalFields: ["eyebrow"],
    map({ technology }) {
      return {
        eyebrow: technology.eyebrow,
        title: "Values",
        items: technology.features
      };
    }
  },
  timeline: {
    canonicalId: "about.timeline.v1",
    references: {
      identity: createRepositoryReference("brandLibrary", "brand.homepage.identity", "about-timeline-placeholder")
    },
    requiredFields: ["displayName"],
    optionalFields: [],
    map({ identity }) {
      return {
        title: "Brand Timeline",
        status: "Placeholder",
        referenceLabel: identity.displayName
      };
    }
  }
};
