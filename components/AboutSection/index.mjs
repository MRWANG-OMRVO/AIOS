import { escapeHtml } from "../../utilities/html.mjs";

export function renderAboutSection(content = {}) {
  return `
    <section class="section about-section" data-section="about-company-introduction">
      <div class="section__inner about-section__inner">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h1>${escapeHtml(content.title)}</h1>
        <p>${escapeHtml(content.description)}</p>
      </div>
    </section>
  `;
}
