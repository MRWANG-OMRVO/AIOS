import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderCompliance(compliance = {}) {
  const items = compliance.items ?? [];

  return `
    <section class="section compliance-section" data-section="quality-compliance">
      <!-- Repository Reference: Product Repository / Compliance Reference -->
      <div class="section__inner">
        <div class="section-heading">
          <p class="eyebrow">${escapeHtml(compliance.eyebrow)}</p>
          <h2>${escapeHtml(compliance.title)}</h2>
          ${renderLink(compliance.action)}
        </div>
        <p class="compliance-section__context">${escapeHtml(compliance.productScope?.contextLabel)}</p>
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
