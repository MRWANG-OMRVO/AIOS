import { escapeHtml } from "../../utilities/html.mjs";

export function renderLaboratoryTestingSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section laboratory-testing-section" data-section="laboratory-testing">
      <div class="section__inner technology-section__grid">
        <div class="technology-section__media" aria-label="${escapeHtml(content.mediaAlt)}">${escapeHtml(content.mediaLabel)}</div>
        <div class="technology-section__content">
          <p class="eyebrow">Testing</p>
          <h2>${escapeHtml(content.title)}</h2>
          <div class="feature-list">
            ${items.map((item) => `<div><span></span><p>${escapeHtml(item.title)}</p></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
