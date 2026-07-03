import { escapeHtml } from "../../utilities/html.mjs";

export function renderRegulatorySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section regulatory-section" data-section="regulatory-compliance">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.status)}</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <div class="process-list">
          ${items.map((item) => `
            <article>
              <span>${escapeHtml(item.code)}</span>
              <p>${escapeHtml(item.description)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
