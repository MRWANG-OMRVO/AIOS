import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderFeaturedProducts(featuredProducts = {}) {
  const meta = featuredProducts.meta ?? {};
  const items = featuredProducts.items ?? [];

  return `
    <section class="section featured-products" data-section="featured-products">
      <!-- Repository Reference: Product Library / Product Repository -->
      <div class="section__inner">
        <div class="section-heading">
          <p class="eyebrow">${escapeHtml(meta.eyebrow)}</p>
          <h2>${escapeHtml(meta.title)}</h2>
          ${renderLink(meta.action)}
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
