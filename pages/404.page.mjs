import { renderPagePlaceholder } from "../utilities/page-placeholder.mjs";

export async function render404Page() {
  return renderPagePlaceholder({
    label: "404 Page",
    route: "/404"
  });
}
