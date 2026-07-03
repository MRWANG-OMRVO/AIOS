import { escapeHtml } from "../../utilities/html.mjs";

export function renderTechnology(technology = {}) {
  const features = technology.features ?? [];

  return `
    <section class="section technology-section" data-section="technology">
      <!-- Repository Reference: Brand Repository -->
      <div class="section__inner technology-section__grid">
        <div class="technology-section__media">${escapeHtml(technology.mediaLabel)}</div>
        <div class="technology-section__content">
          <p class="eyebrow">${escapeHtml(technology.eyebrow)}</p>
          <h2>${escapeHtml(technology.title)}</h2>
          <p>${escapeHtml(technology.description)}</p>
          <div class="feature-list">
            ${features.map((feature) => `<div><span></span><p>${escapeHtml(feature)}</p></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
