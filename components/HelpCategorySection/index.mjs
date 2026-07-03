import { escapeHtml } from "../../utilities/html.mjs";

export function renderHelpCategorySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section help-category-section" data-section="help-categories">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="product-category-nav">
          ${items.map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a>`).join("")}
        </div>
      </div>
    </section>
  `;
}
