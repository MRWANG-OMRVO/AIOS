import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductSpecificationSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section product-specification-section" data-section="product-specifications">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <dl class="product-specification-section__list">
          ${items.map((item) => `
            <div>
              <dt>${escapeHtml(item.label)}</dt>
              <dd>${escapeHtml(item.value)}</dd>
            </div>
          `).join("")}
        </dl>
      </div>
    </section>
  `;
}
