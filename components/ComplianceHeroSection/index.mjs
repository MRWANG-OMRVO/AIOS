import { escapeHtml } from "../../utilities/html.mjs";

export function renderComplianceHeroSection(content = {}) {
  return `
    <section class="section compliance-hero-section" data-section="compliance-hero">
      <div class="section__inner technology-hero-section__grid">
        <div>
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h1>${escapeHtml(content.title)}</h1>
        </div>
        <div class="technology-hero-section__media" aria-label="${escapeHtml(content.mediaAlt)}">${escapeHtml(content.mediaLabel)}</div>
      </div>
    </section>
  `;
}
