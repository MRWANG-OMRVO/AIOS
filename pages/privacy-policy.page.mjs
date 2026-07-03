import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function renderPrivacyPolicyPage() {
  return renderPagePlaceholder({
    label: "Privacy Policy Page",
    route: "/privacy-policy"
  });
}
