import { renderGlobalFooter } from "./global-footer.mjs";
import { renderGlobalHeader } from "./global-header.mjs";
import { renderSeoMetaContainer } from "./meta-provider.mjs";
import { renderThemeAttributes } from "./theme-provider.mjs";

export function renderGlobalLayout({ page, layout, meta, theme }) {
  return `<!doctype html>
<html lang="${meta.lang}">
<head>${renderSeoMetaContainer(meta)}
  <link rel="stylesheet" href="/styles/global.css">
</head>
<body ${renderThemeAttributes(theme)}>
  <div class="theme-container">
    ${renderGlobalHeader(layout.header)}
    <main class="page-container" data-layout="global">
      <div class="content-container">
${page}
      </div>
    </main>
    ${renderGlobalFooter(layout.footer)}
  </div>
</body>
</html>`;
}
