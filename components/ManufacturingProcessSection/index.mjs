import { escapeHtml } from "../../utilities/html.mjs";

export function renderManufacturingProcessSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section manufacturing-process-section" data-section="manufacturing-process">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.status)}</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <div class="process-list">
          ${items.map((item, index) => `
            <article>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <p>${escapeHtml(item)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
