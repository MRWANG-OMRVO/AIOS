import { escapeHtml } from "../../utilities/html.mjs";

export function renderComplianceDocumentSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section compliance-document-section" data-section="compliance-documents">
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
