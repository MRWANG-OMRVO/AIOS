import {
  renderBrandIdentitySection,
  renderBrandPhilosophySection,
  renderBrandPromiseSection,
  renderBrandStandardSection,
  renderBrandStorySection
} from "../components/index.mjs";
import { brandContentMapping } from "../config/brand-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderBrandPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(brandContentMapping);

  return [
    renderBrandStorySection(content.story),
    renderBrandPhilosophySection(content.philosophy),
    renderBrandPromiseSection(content.promise),
    renderBrandIdentitySection(content.identity),
    renderBrandStandardSection(content.standards)
  ].join("");
}
