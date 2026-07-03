import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductCategorySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section product-category-section" data-section="product-category-navigation">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <nav class="product-category-nav" aria-label="Product category navigation">
          ${items.map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join("")}
        </nav>
      </div>
    </section>
  `;
}
