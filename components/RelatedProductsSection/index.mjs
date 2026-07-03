import { escapeHtml } from "../../utilities/html.mjs";

export function renderRelatedProductsSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section related-products-section" data-section="related-products">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="product-grid">
          ${items.map((item) => `
            <article class="product-card">
              <div class="product-card__media">${escapeHtml(item.mediaLabel)}</div>
              <div class="product-card__body">
                <p class="product-card__category">${escapeHtml(item.category)}</p>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
