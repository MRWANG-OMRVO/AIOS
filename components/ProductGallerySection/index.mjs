import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductGallerySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section product-gallery-section" data-section="product-gallery">
      <div class="section__inner">
        <div class="section-heading">
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="product-gallery-section__grid">
          ${items.map((item) => `
            <figure>
              <div>${escapeHtml(item.label)}</div>
              <figcaption>${escapeHtml(item.alt)}</figcaption>
            </figure>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
