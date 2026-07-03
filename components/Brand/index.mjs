import { escapeHtml } from "../../utilities/html.mjs";

export function renderBrand(brand = {}) {
  const metrics = brand.metrics ?? [];

  return `
    <section class="section brand-section" data-section="brand-introduction">
      <!-- Repository Reference: Brand Library -->
      <div class="section__inner brand-section__grid">
        <div>
          <p class="eyebrow">${escapeHtml(brand.eyebrow)}</p>
          <h2>${escapeHtml(brand.title)}</h2>
        </div>
        <div class="brand-section__copy">
          <p>${escapeHtml(brand.description)}</p>
          <div class="metric-row">
            ${metrics.map((metric) => `
              <div class="metric-card">
                <strong>${escapeHtml(metric.value)}</strong>
                <span>${escapeHtml(metric.label)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
