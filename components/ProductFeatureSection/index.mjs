import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductFeatureSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section product-feature-section" data-section="product-features-benefits">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="values-grid">
          ${items.map((item) => `
            <article>
              <span></span>
              <p>${escapeHtml(item)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
