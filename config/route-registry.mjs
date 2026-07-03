export const routeRegistry = [
  { path: "/", page: "home", title: "Home", description: "Official website entry for brand, products, technology, compliance, downloads, and support.", rendering: "hybrid-ready" },
  { path: "/about", page: "about", title: "About", description: "Company introduction, mission, vision, values, and brand timeline.", rendering: "static-ready" },
  { path: "/brand", page: "brand", title: "Brand", description: "Brand story, philosophy, promise, identity, and standards.", rendering: "static-ready" },
  { path: "/products", page: "products", title: "Products", description: "Product Center with categories, featured products, product grid, FAQ, and CTA.", rendering: "static-ready" },
  { path: "/products/:id", page: "productDetail", title: "Product Detail", description: "Product detail page with gallery, overview, specifications, compliance, downloads, related products, FAQ, and CTA.", rendering: "static-ready" },
  { path: "/technology", page: "technology", title: "Technology", description: "Technology Center with core technology, platform, process, quality, testing, timeline, FAQ, and CTA.", rendering: "static-ready" },
  { path: "/compliance", page: "compliance", title: "Compliance", description: "Quality and Compliance Center for quality systems, testing, evidence, downloads, FAQ, and CTA.", rendering: "static-ready" },
  { path: "/downloads", page: "downloads", title: "Downloads", description: "Digital Asset and Download Center for documents, assets, media resources, version history, FAQ, and CTA.", rendering: "static-ready" },
  { path: "/help", page: "help", title: "Help", description: "Help Center with categories, FAQ, usage guides, shipping, warranty, support, downloads, and CTA.", rendering: "static-ready" },
  { path: "/faq", page: "faq", title: "FAQ", description: "Frequently asked questions placeholder registered for future support expansion.", rendering: "static-ready" },
  { path: "/news", page: "news", title: "News", description: "News and blog placeholder registered for future content publishing.", rendering: "static-ready" },
  { path: "/contact", page: "contact", title: "Contact", description: "Contact page placeholder registered for future support and inquiry workflows.", rendering: "static-ready" },
  { path: "/privacy-policy", page: "privacyPolicy", title: "Privacy Policy", description: "Privacy Policy page placeholder registered for legal publication.", rendering: "static-ready" },
  { path: "/terms-of-service", page: "termsOfService", title: "Terms of Service", description: "Terms of Service page placeholder registered for legal publication.", rendering: "static-ready" },
  { path: "/404", page: "notFound", title: "404", description: "Not found page for unmatched website routes.", rendering: "static-ready" }
];

export const reservedRouteRegistry = [
  { path: "/search", status: "reserved" },
  { path: "/customer-portal", status: "reserved" },
  { path: "/dealer-portal", status: "reserved" }
];

function getRoutePattern(path) {
  const pattern = path.replace(/:[^/]+/g, "[^/]+");
  return new RegExp(`^${pattern}$`);
}

export function matchRoute(pathname) {
  return routeRegistry.find((route) => getRoutePattern(route.path).test(pathname));
}

export function getNotFoundRoute(pathname) {
  return {
    ...routeRegistry.find((route) => route.path === "/404"),
    requestedPath: pathname
  };
}
