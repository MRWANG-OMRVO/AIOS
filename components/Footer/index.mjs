import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderFooter(brand = {}) {
  const footerLinks = brand.footerLinks ?? [];

  return `
    <footer class="site-footer" data-section="footer">
      <!-- Repository Reference: Brand Library -->
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <strong>${escapeHtml(brand.displayName)}</strong>
          <p>${escapeHtml(brand.footerSummary)}</p>
        </div>
        <nav class="site-footer__links" aria-label="Footer navigation">
          ${footerLinks.map((link) => renderLink(link)).join("")}
        </nav>
      </div>
      <div class="site-footer__bottom">
        <span>${escapeHtml(brand.copyright)}</span>
      </div>
    </footer>
  `;
}
