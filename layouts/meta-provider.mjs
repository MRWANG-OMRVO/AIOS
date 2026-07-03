import { escapeHtml } from "../utilities/html.mjs";
import { siteConfig } from "../config/site.config.mjs";

export function getMetaContainer(route) {
  const title = route?.title ? `${route.title} | OMRVO` : "OMRVO Official Website";

  return {
    lang: "en",
    title,
    description: route?.description ?? "",
    robots: "index,follow",
    canonicalUrl: route?.canonicalUrl ?? ""
  };
}

export function renderSeoMetaContainer(meta) {
  const description = meta.description
    ? `<meta name="description" content="${escapeHtml(meta.description)}">`
    : "";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.siteName,
    url: siteConfig.canonicalBaseUrl
  };

  return `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="${escapeHtml(meta.robots)}">
  ${description}
  ${meta.canonicalUrl ? `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}">` : ""}
  <script type="application/ld+json">${JSON.stringify(structuredData)}</script>
  <title>${escapeHtml(meta.title)}</title>`;
}
