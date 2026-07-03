import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductComparisonSection(content = {}) {
  return `
    <section class="section product-comparison-section" data-section="product-comparison" data-status="reserved">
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
