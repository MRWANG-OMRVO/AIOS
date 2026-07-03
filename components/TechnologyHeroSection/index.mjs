import { escapeHtml } from "../../utilities/html.mjs";

export function renderTechnologyHeroSection(content = {}) {
  return `
    <section class="section technology-hero-section" data-section="technology-hero">
      <div class="section__inner technology-hero-section__grid">
        <div>
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h1>${escapeHtml(content.title)}</h1>
          <p>${escapeHtml(content.description)}</p>
        </div>
        <div class="technology-hero-section__media">${escapeHtml(content.mediaLabel)}</div>
      </div>
    </section>
  `;
}
