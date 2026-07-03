import { escapeHtml } from "./html.mjs";

export function renderPagePlaceholder({ label, route }) {
  return `
    <section class="page-placeholder" data-page="${escapeHtml(route)}">
      <div class="page-placeholder__inner">
        <p class="eyebrow">Page Placeholder</p>
        <h1>${escapeHtml(label)}</h1>
        <p>Placeholder content reserved for future implementation.</p>
      </div>
    </section>
  `;
}
