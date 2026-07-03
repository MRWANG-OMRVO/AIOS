import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderDownloadCTASection(content = {}) {
  return `
    <section class="section download-cta-section" data-section="download-cta">
      <div class="section__inner product-cta-section__inner">
        <h2>${escapeHtml(content.title)}</h2>
        ${content.action ? renderLink(content.action, "button button--primary") : ""}
      </div>
    </section>
  `;
}
