import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function renderTermsOfServicePage() {
  return renderPagePlaceholder({
    label: "Terms of Service Page",
    route: "/terms-of-service"
  });
}
