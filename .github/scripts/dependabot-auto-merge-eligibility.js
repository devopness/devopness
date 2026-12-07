/**
 * Decide whether a Dependabot PR should be approved and auto-merged.
 *
 * Version updates (patch/minor): any manifest directory (existing behavior).
 * Security updates (patch/minor): only root npm, JS SDK npm, and Python pip.
 * Major updates: never auto-merge.
 */

const ALLOWED_SECURITY_DIRECTORIES = new Set([
  "/",
  "/packages/sdks/javascript",
  "/packages/sdks/python",
]);

const SEMVER_PRIORITY = [
  "version-update:semver-major",
  "version-update:semver-minor",
  "version-update:semver-patch",
];

function parseJsonArray(value) {
  if (value == null || value === "") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function highestSemverUpdateType(updateTypes) {
  const set = new Set(updateTypes.filter(Boolean));
  return SEMVER_PRIORITY.find((type) => set.has(type)) ?? null;
}

function isPatchOrMinor(updateType) {
  return (
    updateType === "version-update:semver-patch" ||
    updateType === "version-update:semver-minor"
  );
}

function isSecurityPullRequest({ ghsaId, alertState, dependencyGroup, labels }) {
  if (ghsaId && String(ghsaId).trim() !== "") return true;
  if (alertState && String(alertState).trim() !== "") return true;
  if (dependencyGroup === "security") return true;
  return labels.some((label) => label.name === "security");
}

function resolveDirectory(deps, metadataDirectory) {
  const directories = [...new Set(deps.map((d) => d.directory).filter(Boolean))];
  if (directories.length === 1) return directories[0];
  if (metadataDirectory) return metadataDirectory;
  return directories[0] ?? "";
}

function evaluate(options) {
  const deps = parseJsonArray(options.dependenciesJson);
  const labels = parseJsonArray(options.labelsJson);
  const directory = resolveDirectory(deps, options.directory);
  const updateType =
    options.updateType?.trim() ||
    highestSemverUpdateType(deps.map((d) => d.updateType));

  const patchOrMinor = isPatchOrMinor(updateType);
  const security = isSecurityPullRequest({
    ghsaId: options.ghsaId,
    alertState: options.alertState,
    dependencyGroup: options.dependencyGroup,
    labels,
  });

  let shouldAutoMerge = false;
  if (patchOrMinor) {
    if (security) {
      shouldAutoMerge = ALLOWED_SECURITY_DIRECTORIES.has(directory);
    } else {
      shouldAutoMerge = true;
    }
  }

  return {
    shouldAutoMerge,
    directory,
    updateType: updateType ?? "",
    security,
  };
}

function main() {
  const result = evaluate({
    dependenciesJson: process.env.DEPENDENCIES_JSON,
    updateType: process.env.UPDATE_TYPE,
    directory: process.env.DIRECTORY,
    ghsaId: process.env.GHSA_ID,
    alertState: process.env.ALERT_STATE,
    dependencyGroup: process.env.DEPENDENCY_GROUP,
    labelsJson: process.env.PR_LABELS_JSON,
  });

  const outputPath = process.env.GITHUB_OUTPUT;
  if (outputPath) {
    const lines = [
      `should-auto-merge=${result.shouldAutoMerge}`,
      `directory=${result.directory}`,
      `update-type=${result.updateType}`,
      `security=${result.security}`,
    ];
    require("fs").appendFileSync(outputPath, `${lines.join("\n")}\n`);
  }

  console.log(JSON.stringify(result, null, 2));
}

if (require.main === module) main();

module.exports = { evaluate, ALLOWED_SECURITY_DIRECTORIES };