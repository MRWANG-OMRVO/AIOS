import { escapeHtml } from "../../utilities/html.mjs";

export function renderVisionSection(content = {}) {
  return `
    <section class="section vision-section" data-section="vision">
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
