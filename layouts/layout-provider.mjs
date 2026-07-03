import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";
import { createRepositoryReference } from "../utilities/repository-reference.mjs";
import { navigationRegistry } from "../config/navigation-registry.mjs";
import { renderGlobalLayout } from "./global-layout.mjs";
import { getMetaContainer } from "./meta-provider.mjs";
import { getThemeContainer } from "./theme-provider.mjs";

const globalLayoutReferences = {
  brandIdentity: createRepositoryReference("brandLibrary", "brand.homepage.identity", "global-layout")
};

async function getGlobalLayoutModel() {
  const repositoryAdapter = createRepositoryAdapter();
  const brandIdentity = await repositoryAdapter.get(globalLayoutReferences.brandIdentity);

  return {
    header: {
      displayName: brandIdentity.displayName,
      homeLabel: brandIdentity.homeLabel,
      navigation: navigationRegistry.primary
    },
    footer: {
      displayName: brandIdentity.displayName,
      footerSummary: brandIdentity.footerSummary,
      footerLinks: navigationRegistry.footer,
      copyright: brandIdentity.copyright
    }
  };
}

export async function renderWithGlobalLayout({ page, route }) {
  const [layout, meta, theme] = await Promise.all([
    getGlobalLayoutModel(),
    getMetaContainer(route),
    getThemeContainer()
  ]);

  return renderGlobalLayout({
    page,
    layout,
    meta,
    theme
  });
}
