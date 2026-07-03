import { escapeHtml } from "../../utilities/html.mjs";

export function renderCoreTechnologySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section core-technology-section" data-section="core-technology-overview">
      <div class="section__inner split-section">
        <div>
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="split-section__content">
          <h3>${escapeHtml(content.heading)}</h3>
          <p>${escapeHtml(content.description)}</p>
          <div class="feature-list feature-list--light">
            ${items.map((item) => `<div><span></span><p>${escapeHtml(item)}</p></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
