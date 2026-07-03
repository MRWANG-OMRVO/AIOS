import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function renderFaqPage() {
  return renderPagePlaceholder({
    label: "FAQ Page",
    route: "/faq"
  });
}
