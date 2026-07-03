import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderProductHeroSection(content = {}) {
  return `
    <section class="section product-hero-section" data-section="product-hero">
      <div class="section__inner product-hero-section__inner">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h1>${escapeHtml(content.title)}</h1>
        ${content.description ? `<p>${escapeHtml(content.description)}</p>` : ""}
        ${content.mediaLabel ? `<div class="product-hero-section__media">${escapeHtml(content.mediaLabel)}</div>` : ""}
        ${content.action ? renderLink(content.action, "button button--primary") : ""}
      </div>
    </section>
  `;
}
