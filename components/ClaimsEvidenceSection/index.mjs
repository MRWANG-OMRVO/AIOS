import { escapeHtml } from "../../utilities/html.mjs";

export function renderClaimsEvidenceSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section claims-evidence-section" data-section="claims-evidence">
      <div class="section__inner split-section">
        <div>
          <p class="eyebrow">Evidence Reference</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="split-section__content">
          <p>${escapeHtml(content.description)}</p>
          <div class="feature-list feature-list--light">
            ${items.map((item) => `<div><span></span><p>${escapeHtml(item.title)}</p></div>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
