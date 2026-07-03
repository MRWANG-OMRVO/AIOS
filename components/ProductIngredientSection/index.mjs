import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductIngredientSection(content = {}) {
  return `
    <section class="section product-ingredient-section" data-section="product-ingredients-materials">
      <div class="section__inner placeholder-band">
        <div>
          <p class="eyebrow">${escapeHtml(content.status)}</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <p>${escapeHtml(content.referenceLabel)} · ${escapeHtml(content.adapterMode)}</p>
      </div>
    </section>
  `;
}
