import { escapeHtml } from "../../utilities/html.mjs";

export function renderDownloadHeroSection(content = {}) {
  return `
    <section class="section download-hero-section" data-section="download-hero">
      <div class="section__inner technology-hero-section__grid">
        <div>
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h1>${escapeHtml(content.title)}</h1>
          <p>${escapeHtml(content.description)}</p>
        </div>
        <div class="technology-hero-section__media" aria-label="${escapeHtml(content.mediaAlt)}">${escapeHtml(content.mediaLabel)}</div>
      </div>
    </section>
  `;
}
