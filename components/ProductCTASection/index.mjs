import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderProductCTASection(content = {}) {
  return `
    <section class="section product-cta-section" data-section="product-cta">
      <div class="section__inner product-cta-section__inner">
        <h2>${escapeHtml(content.title)}</h2>
        ${content.action ? renderLink(content.action, "button button--primary") : ""}
      </div>
    </section>
  `;
}
