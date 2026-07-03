import { escapeHtml } from "../../utilities/html.mjs";

export function renderInnovationTimelineSection(content = {}) {
  return `
    <section class="section innovation-timeline-section" data-section="innovation-timeline">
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
