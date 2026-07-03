import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function renderNewsPage() {
  return renderPagePlaceholder({
    label: "News Page",
    route: "/news"
  });
}
