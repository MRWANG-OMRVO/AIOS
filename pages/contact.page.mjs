import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function renderContactPage() {
  return renderPagePlaceholder({
    label: "Contact Page",
    route: "/contact"
  });
}
