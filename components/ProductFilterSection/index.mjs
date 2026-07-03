import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductFilterSection(content = {}) {
  return `
    <section class="section product-filter-section" data-section="product-filters" data-status="reserved">
      <div class="section__inner placeholder-band">
        <div>
          <p class="eyebrow">${escapeHtml(content.status)}</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <p>${escapeHtml(content.referenceLabel)}</p>
      </div>
    </section>
  `;
}
