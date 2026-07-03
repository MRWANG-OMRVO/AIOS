import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductOverviewSection(content = {}) {
  return `
    <section class="section product-overview-section" data-section="product-overview">
      <div class="section__inner split-section">
        <p class="eyebrow">${escapeHtml(content.category)}</p>
        <div class="split-section__content">
          <h2>${escapeHtml(content.title)}</h2>
          <h3>${escapeHtml(content.heading)}</h3>
          <p>${escapeHtml(content.description)}</p>
        </div>
      </div>
    </section>
  `;
}
