import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandPhilosophySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section brand-philosophy-section" data-section="brand-philosophy">
      <div class="section__inner technology-section__grid">
        <div class="technology-section__media">${escapeHtml(content.eyebrow)}</div>
        <div class="technology-section__content">
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
          <div class="feature-list">
            ${items.map((item) => `<div><span></span><p>${escapeHtml(item)}</p></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
