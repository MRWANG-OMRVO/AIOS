import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderDownloadEntrySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section download-entry-section" data-section="downloads-quick-access">
      <div class="section__inner download-preview__grid">
        <div>
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
          ${content.action ? renderLink(content.action, "button button--secondary") : ""}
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
