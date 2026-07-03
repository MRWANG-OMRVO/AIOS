import { escapeHtml } from "../../utilities/html.mjs";

export function renderProductFAQSection(content = {}) {
  const items = content.items ?? [];

  return `
    <section class="section product-faq-section" data-section="product-faq-preview">
      <div class="section__inner faq-preview__grid">
        <div>
          <p class="eyebrow">Product Support</p>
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
