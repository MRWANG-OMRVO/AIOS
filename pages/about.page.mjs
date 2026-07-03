import {
  renderAboutSection,
  renderMissionSection,
  renderTimelineSection,
  renderValuesSection,
  renderVisionSection
} from "../components/index.mjs";
import { aboutContentMapping } from "../config/about-content.mapping.mjs";
import { createRepositoryAdapter } from "../utilities/repository-adapter.mjs";

export async function renderAboutPage() {
  const repositoryAdapter = createRepositoryAdapter();
  const content = await repositoryAdapter.resolveContentMapping(aboutContentMapping);

  return [
    renderAboutSection(content.companyIntroduction),
    renderMissionSection(content.mission),
    renderVisionSection(content.vision),
    renderValuesSection(content.values),
    renderTimelineSection(content.timeline)
  ].join("");
}
