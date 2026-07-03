import { escapeHtml } from "../../utilities/html.mjs";

export function renderQualityManagementSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section quality-management-section" data-section="quality-management-system">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <p class="quality-management-section__lead">${escapeHtml(content.description)}</p>
        <div class="compliance-grid">
          ${items.map((item) => `
            <article>
              <span>${escapeHtml(item.code)}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
