import { pageRegistry } from "../config/page-registry.mjs";
import { getNotFoundRoute, matchRoute } from "../config/route-registry.mjs";
import { renderBaseLayout } from "../layouts/base-layout.mjs";
import { getCanonicalUrl } from "../utilities/canonical-url.mjs";

export async function renderRoute(pathname) {
  const matchedRoute = matchRoute(pathname);
  const route = matchedRoute ?? getNotFoundRoute(pathname);
  const pageRegistration = pageRegistry[route.page] ?? pageRegistry.notFound;
  const page = await pageRegistration.render({ route, pathname });
  const canonicalUrl = getCanonicalUrl(matchedRoute, pathname);

  return {
    status: matchedRoute ? 200 : 404,
    html: await renderBaseLayout({
      page,
      route: {
        ...route,
        canonicalUrl
      }
    })
  };
}
