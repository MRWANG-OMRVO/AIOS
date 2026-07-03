import { renderWithGlobalLayout } from "./layout-provider.mjs";

export async function renderBaseLayout({ page, route }) {
  return renderWithGlobalLayout({ page, route });
}
