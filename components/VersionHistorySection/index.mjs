import { escapeHtml } from "../../utilities/html.mjs";

export function renderVersionHistorySection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section version-history-section" data-section="version-history">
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
              <span>${escapeHtml(item.type)}</span>
              <p>${escapeHtml(item.title)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
