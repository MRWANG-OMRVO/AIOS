import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandStorySection(content = {}) {
  return `
    <section class="section brand-story-section" data-section="brand-story">
      <div class="section__inner about-section__inner">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h1>${escapeHtml(content.title)}</h1>
        <p>${escapeHtml(content.description)}</p>
      </div>
    </section>
  `;
}
