import { escapeHtml } from "../../utilities/html.mjs";

export function renderFAQSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section faq-section" data-section="frequently-asked-questions">
      <div class="section__inner faq-preview__grid">
        <div>
          <p class="eyebrow">Help</p>
          <h2>${escapeHtml(content.title)}</h2>
        </div>
        <div class="faq-list">
          ${items.map((item, index) => `
            <details ${index === 0 ? "open" : ""}>
              <summary>${escapeHtml(item.question)}</summary>
              <p>${escapeHtml(item.answer)}</p>
            </details>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
