import { siteConfig } from "../config/site.config.mjs";

function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return `/${pathname.replace(/^\/+|\/+$/g, "")}`;
}

export function getCanonicalPath(route, pathname) {
  if (!route) {
    return "/404";
  }

  if (route.path.includes(":")) {
    return normalizePath(pathname);
  }

  return normalizePath(route.path);
}

export function getCanonicalUrl(route, pathname) {
  return `${siteConfig.canonicalBaseUrl}${getCanonicalPath(route, pathname)}`;
}
