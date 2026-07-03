import { escapeHtml } from "../../utilities/html.mjs";

export function renderTechnologyPlatformSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section technology-platform-section" data-section="technology-platform">
      <div class="section__inner">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Platform</p>
            <h2>${escapeHtml(content.title)}</h2>
          </div>
        </div>
        <p class="technology-platform-section__lead">${escapeHtml(content.description)}</p>
        <div class="values-grid">
          ${items.map((item) => `<article><span></span><p>${escapeHtml(item)}</p></article>`).join("")}
        </div>
      </div>
    </section>
  `;
}
