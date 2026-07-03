import { escapeHtml } from "../../utilities/html.mjs";

export function renderMissionSection(content = {}) {
  return `
    <section class="section mission-section" data-section="mission">
      <div class="section__inner split-section">
        <p class="eyebrow">${escapeHtml(content.label)}</p>
        <div class="split-section__content">
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
        </div>
      </div>
    </section>
  `;
}
