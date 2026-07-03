import { readFile } from "node:fs/promises";
import path from "node:path";
import { repositoryConfig } from "../config/repository.config.mjs";
import { getProductionRepositorySource } from "./production-repository-source.mjs";
import { getRepositoryReferenceKey, isRepositoryReference } from "./repository-reference.mjs";

const sourceCache = new Map();

async function readSource(source) {
  const sourceFile = repositoryConfig.sources[source];

  if (!sourceFile) {
    throw new Error(`Repository source is not configured: ${source}`);
  }

  if (!sourceCache.has(source)) {
    if (repositoryConfig.adapter === "production") {
      sourceCache.set(source, await getProductionRepositorySource(source));
    } else {
      const filePath = path.join(process.cwd(), repositoryConfig.basePath, sourceFile);
      const raw = await readFile(filePath, "utf8");
      sourceCache.set(source, JSON.parse(raw));
    }
  }

  return sourceCache.get(source);
}

export function createRepositoryAdapter() {
  async function get(reference) {
    if (!isRepositoryReference(reference)) {
      throw new Error("Repository adapter requires a repository reference.");
    }

    const sourceData = await readSource(reference.source);
    const objectData = sourceData[reference.referenceId];

    if (!objectData) {
      throw new Error(`Repository object not found: ${getRepositoryReferenceKey(reference)}`);
    }

    return {
      ...objectData,
      reference
    };
  }

  async function list(references) {
    return Promise.all(references.map((reference) => get(reference)));
  }

  async function resolveReferenceSet(references) {
    const resolvedEntries = await Promise.all(
      Object.entries(references).map(async ([key, referenceValue]) => {
        const resolvedValue = Array.isArray(referenceValue)
          ? await list(referenceValue)
          : await get(referenceValue);

        return [key, resolvedValue];
      })
    );

    return Object.fromEntries(resolvedEntries);
  }

  return {
    get,
    list,

    async resolveContentMapping(contentMapping, context = {}) {
      const mappedEntries = await Promise.all(
        Object.entries(contentMapping).map(async ([sectionKey, mapping]) => {
          const resolvedReferences = await resolveReferenceSet(mapping.references);
          const result = mapping.map(resolvedReferences, context);

          return [
            sectionKey,
            {
              ...result,
              mapping: {
                canonicalId: mapping.canonicalId,
                requiredFields: mapping.requiredFields,
                optionalFields: mapping.optionalFields
              }
            }
          ];
        })
      );

      return Object.fromEntries(mappedEntries);
    }
  };
}
