import { escapeHtml } from "../../utilities/html.mjs";

export function renderComplianceDownloadSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section compliance-download-section" data-section="compliance-downloads">
      <div class="section__inner download-preview__grid">
        <div>
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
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
