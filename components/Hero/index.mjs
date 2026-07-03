import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderHero(hero = {}) {
  const content = hero.content ?? {};
  const asset = hero.asset ?? {};

  return `
    <section class="hero" data-section="hero">
      <!-- Repository Reference: Brand Library / Digital Asset Library -->
      <div class="hero__inner">
        <div class="hero__content">
          <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
          <h1>${escapeHtml(content.title)}</h1>
          <p class="hero__lead">${escapeHtml(content.description)}</p>
          <div class="hero__actions">
            ${renderLink(content.primaryAction, "button button--primary")}
            ${renderLink(content.secondaryAction, "button button--secondary")}
          </div>
        </div>
        <div class="hero__visual" aria-label="${escapeHtml(asset.alt)}">
          <div class="hero__visual-card">
            <span>${escapeHtml(asset.label)}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
