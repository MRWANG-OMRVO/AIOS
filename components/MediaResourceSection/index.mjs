import { escapeHtml } from "../../utilities/html.mjs";

export function renderMediaResourceSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section media-resource-section" data-section="media-resources">
      <div class="section__inner technology-section__grid">
        <div class="technology-section__media">${escapeHtml(content.mediaLabel)}</div>
        <div class="technology-section__content">
          <p class="eyebrow">Digital Asset Library</p>
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
          <div class="download-list">
            ${items.map((item) => `
              <a href="${escapeHtml(item.href)}">
                <span>${escapeHtml(item.type)}</span>
                <strong>${escapeHtml(item.title)}</strong>
              </a>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
