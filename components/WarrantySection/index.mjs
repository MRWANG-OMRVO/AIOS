import { escapeHtml } from "../../utilities/html.mjs";

export function renderWarrantySection(content = {}) {
  return `
    <section class="section warranty-section" data-section="returns-warranty">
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
