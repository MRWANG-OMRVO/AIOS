import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrandIdentitySection(content = {}) {
  return `
    <section class="section brand-identity-section" data-section="brand-identity">
      <div class="section__inner brand-identity-section__grid">
        <div class="brand-identity-section__mark" aria-hidden="true"></div>
        <div>
          <p class="eyebrow">Brand Identity</p>
          <h2>${escapeHtml(content.title)}</h2>
          <p>${escapeHtml(content.description)}</p>
        </div>
      </div>
    </section>
  `;
}
