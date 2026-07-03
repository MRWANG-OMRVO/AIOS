import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandAssetSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section brand-asset-section" data-section="brand-assets">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Brand Repository</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <p class="brand-asset-section__lead">${escapeHtml(content.description)}</p>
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
