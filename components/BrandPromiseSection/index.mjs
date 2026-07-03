import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandPromiseSection(content = {}) {
  return `
    <section class="section brand-promise-section" data-section="brand-promise">
      <div class="section__inner split-section">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <div class="split-section__content">
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
        </div>
      </div>
    </section>
  `;
}
