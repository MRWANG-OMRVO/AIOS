import { escapeHtml } from "../../utilities/html.mjs";

export function renderQualityAssuranceSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section quality-assurance-section" data-section="quality-assurance">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.heading)}</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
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
