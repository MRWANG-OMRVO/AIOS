import { escapeHtml } from "../../utilities/html.mjs";

export function renderShippingSection(content = {}) {
  return `
    <section class="section shipping-section" data-section="orders-shipping">
      <div class="section__inner placeholder-band">
        <div>
          <p class="eyebrow">${escapeHtml(content.status)}</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <p>${escapeHtml(content.description)}</p>
      </div>
    </section>
  `;
}
