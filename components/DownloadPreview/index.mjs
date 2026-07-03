import { escapeHtml } from "../../utilities/html.mjs";

export function renderDownloadPreview(downloads = {}) {
  const items = downloads.items ?? [];

  return `
    <section class="section download-preview" data-section="download-center">
      <!-- Repository Reference: Digital Asset Library -->
      <div class="section__inner download-preview__grid">
        <div>
          <p class="eyebrow">${escapeHtml(downloads.eyebrow)}</p>
          <h2>${escapeHtml(downloads.title)}</h2>
          <p>${escapeHtml(downloads.description)}</p>
        </div>
        <div class="download-list">
          ${items.map((item) => `
            <a href="${escapeHtml(item.href)}">
              <span>${escapeHtml(item.type)}</span>
              <strong>${escapeHtml(item.title)}</strong>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
