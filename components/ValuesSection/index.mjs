import { escapeHtml } from "../../utilities/html.mjs";

export function renderValuesSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section values-section" data-section="values">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <div class="values-grid">
          ${items.map((item) => `
            <article>
              <span></span>
              <p>${escapeHtml(item)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
