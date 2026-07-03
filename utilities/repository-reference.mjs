export function createRepositoryReference(source, referenceId, usage = "display") {
  return {
    source,
    referenceId,
    usage
  };
}

export function isRepositoryReference(value) {
  return Boolean(
    value &&
    typeof value === "object" &&
    typeof value.source === "string" &&
    typeof value.referenceId === "string"
  );
}

export function getRepositoryReferenceKey(reference) {
  return `${reference.source}:${reference.referenceId}`;
}
