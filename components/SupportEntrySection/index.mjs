import { escapeHtml, renderLink } from "../../utilities/html.mjs";

export function renderSupportEntrySection(content = {}) {
  return `
    <section class="section support-entry-section" data-section="contact-support">
      <div class="section__inner split-section">
        <div>
          <p class="eyebrow">Support</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="split-section__content">
          <p>${escapeHtml(content.description)}</p>
          ${content.action ? renderLink(content.action, "button button--primary") : ""}
        </div>
      </div>
    </section>
  `;
}
