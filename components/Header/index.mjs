import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderHeader(brand = {}) {
  const navigation = brand.navigation ?? [];

  return `
    <header class="site-header" data-section="header">
      <!-- Repository Reference: Brand Library / Brand Repository -->
      <div class="site-header__inner">
        <a class="site-header__brand" href="/" aria-label="${escapeHtml(brand.homeLabel)}">
          <span class="site-header__mark" aria-hidden="true"></span>
          <span>${escapeHtml(brand.displayName)}</span>
        </a>
        <nav class="site-header__nav" aria-label="Primary navigation">
          ${navigation.map((link) => renderLink(link)).join("")}
        </nav>
        <div class="site-header__actions">
          <a class="site-header__utility" href="/contact">Contact</a>
          <button class="site-header__menu" type="button" aria-label="Menu">
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}
