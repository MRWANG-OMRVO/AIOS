import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandStandardSection(content = {}) {
  return `
    <section class="section brand-standard-section" data-section="brand-standards">
      <div class="section__inner placeholder-band">
        <div>
          <p class="eyebrow">${escapeHtml(content.status)}</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <p>${escapeHtml(content.referenceLabel)}</p>
      </div>
    </section>
  `;
}
