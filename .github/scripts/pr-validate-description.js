/**
 * Validates pull request descriptions against `.github/PULL_REQUEST_TEMPLATE.md`.
 *
 * Reads `pull_request.body` from the GitHub event payload at `GITHUB_EVENT_PATH`.
 * For local runs, pass `PR_BODY` or write the body to `tmp-pr-description-body.txt` next to this script.
 */

const fs = require("fs");
const path = require("path");

const TEMPLATE_PLACEHOLDER_ISSUE_NUM = 123;
const ISSUES_RESOLVED_SECTION = "Issues resolved by this PR";
const REQUIRED_SECTIONS = [
  ISSUES_RESOLVED_SECTION,
  "Problem and impact",
  "Evidence",
  "Changes",
  "Success criteria",
  "Verification",
  "Risks",
];
const OPTIONAL_SECTIONS = ["Why this approach", "Follow-ups"];

const ISSUE_URL_PATTERN =
  /https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/issues\/\d+/i;
const ISSUE_REF_PATTERN = /#(\d+)/g;

function validatePrDescription(body) {
  if (body == null || String(body).trim() === "") {
    return {
      ok: false,
      field: "PR description",
      message:
        "Pull request description is missing or empty. Fill in the template in `.github/PULL_REQUEST_TEMPLATE.md`.",
    };
  }

  const visible = stripHtmlComments(String(body));
  const sections = parseSections(visible);

  for (const name of REQUIRED_SECTIONS) {
    const sectionResult =
      name === "Problem and impact"
        ? validateProblemSection(sections)
        : name === "Evidence"
          ? validateEvidenceSection(sections)
          : validateRequiredSection(sections, name);
    if (!sectionResult.ok) return sectionResult;
    if (name === ISSUES_RESOLVED_SECTION) {
      const issueResult = validateIssuesResolvedSection(sections);
      if (!issueResult.ok) return issueResult;
    }
    if (name === "Success criteria") {
      const successCriteriaResult = validateSuccessCriteriaSection(sections);
      if (!successCriteriaResult.ok) return successCriteriaResult;
    }
  }

  for (const name of OPTIONAL_SECTIONS) {
    const optionalResult = validateOptionalSection(sections, name);
    if (!optionalResult.ok) return optionalResult;
  }

  return { ok: true };
}

function openFence(line) {
  const indent = /^( {0,3})/.exec(line);
  const rest = line.slice(indent[1].length);
  const backtickOpen = /^(`{3,})([^`]*)$/.exec(rest);
  if (backtickOpen) return { char: "`", len: backtickOpen[1].length };
  const tildeOpen = /^(~{3,})(.*)$/.exec(rest);
  if (tildeOpen) return { char: "~", len: tildeOpen[1].length };
  return null;
}

function closesFence(line, open) {
  const indent = /^( {0,3})/.exec(line);
  const rest = line.slice(indent[1].length);
  const ch = open.char === "`" ? "`" : "~";
  return new RegExp(`^${ch}{${open.len},}\\s*$`).test(rest);
}

function stripHtmlCommentMarkers(text) {
  let stripped = text;
  let previous;
  do {
    previous = stripped;
    stripped = stripped.replace(/<!--[\s\S]*?(?:-->|--!>)/g, "");
  } while (stripped !== previous);
  return stripped
    .replace(/<!--[\s\S]*$/g, "")
    .replace(/(?:-->|--!>)/g, "");
}

function stripHtmlComments(text) {
  const lines = text.split(/\r?\n/);
  const output = [];
  let fence = null;
  let outsideFence = [];

  const flushOutside = () => {
    if (outsideFence.length === 0) return;
    const cleaned = stripHtmlCommentMarkers(outsideFence.join("\n"));
    output.push(...cleaned.split(/\r?\n/));
    outsideFence = [];
  };

  for (const line of lines) {
    if (fence) {
      output.push(line);
      if (closesFence(line, fence)) fence = null;
      continue;
    }

    const opened = openFence(line);
    if (opened) {
      flushOutside();
      output.push(line);
      fence = opened;
      continue;
    }

    outsideFence.push(line);
  }

  flushOutside();
  return output.join("\n");
}

function parseSections(text) {
  const sections = new Map();
  const lines = text.split(/\r?\n/);
  let currentHeading = "";
  const buffer = [];
  let fence = null;

  const flush = () => {
    sections.set(currentHeading, buffer.join("\n").trim());
    buffer.length = 0;
  };

  for (const line of lines) {
    if (fence) {
      buffer.push(line);
      if (closesFence(line, fence)) fence = null;
      continue;
    }

    const opened = openFence(line);
    if (opened) {
      buffer.push(line);
      fence = opened;
      continue;
    }

    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (match) {
      flush();
      currentHeading = match[1].trim();
    } else {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

function validateIssuesResolvedSection(sections) {
  const searchText = stripHtmlComments(
    sections.get(ISSUES_RESOLVED_SECTION) ?? "",
  ).trim();
  const refs = [...searchText.matchAll(ISSUE_REF_PATTERN)].map((m) => Number(m[1]));

  if (refs.includes(TEMPLATE_PLACEHOLDER_ISSUE_NUM)) {
    return {
      ok: false,
      field: `## ${ISSUES_RESOLVED_SECTION}`,
      message:
        'Replace the template placeholder `Closes #123` with a real issue (`Closes #<number>`), a full GitHub issue URL, or `N/A`.',
    };
  }
  if (/\bN\/A\b/i.test(searchText)) return { ok: true };
  if (ISSUE_URL_PATTERN.test(searchText)) return { ok: true };
  if (refs.length > 0) return { ok: true };
  return {
    ok: false,
    field: `## ${ISSUES_RESOLVED_SECTION}`,
    message:
      `In \`## ${ISSUES_RESOLVED_SECTION}\`, add \`Closes #<number>\`, a full \`https://github.com/<owner>/<repo>/issues/<n>\` URL, or \`N/A\` (outside HTML comments).`,
  };
}

function problemSectionHasSubstance(content) {
  let visible = stripHtmlComments(content).trim();
  if (visible === "") return false;
  visible = visible.replace(/^###\s+.+$/gm, "").trim();
  return visible !== "";
}

function validateProblemSection(sections) {
  if (!sections.has("Problem and impact")) {
    return {
      ok: false,
      field: "## Problem and impact",
      message: "Missing required section `## Problem and impact`.",
    };
  }

  const content = sections.get("Problem and impact") ?? "";
  if (!problemSectionHasSubstance(content)) {
    return {
      ok: false,
      field: "## Problem and impact",
      message:
        "In `## Problem and impact`, explain who is affected and what they cannot do today or what breaks for them.",
    };
  }
  return { ok: true };
}

function validateEvidenceSection(sections) {
  const content = sections.get("Evidence") ?? "";
  if (!problemSectionHasSubstance(content)) {
    return {
      ok: false,
      field: "## Evidence",
      message:
        "In `## Evidence`, add proof of the problem: logs, error output, a link, or a screenshot.",
    };
  }
  return { ok: true };
}

function validateRequiredSection(sections, sectionName) {
  if (!sections.has(sectionName)) {
    return {
      ok: false,
      field: `## ${sectionName}`,
      message: `Missing required section \`## ${sectionName}\`.`,
    };
  }

  const content = sections.get(sectionName) ?? "";
  if (isEffectivelyEmpty(content)) {
    return {
      ok: false,
      field: `## ${sectionName}`,
      message: `In \`## ${sectionName}\`, add real content.`,
    };
  }
  return { ok: true };
}

function normalizePlaceholderAnswer(text) {
  let normalized = String(text).trim();
  normalized = normalized.replace(/^[-*+]\s+/, "");
  normalized = normalized.replace(/^\d+\.\s+/, "");

  for (let iteration = 0; iteration < 3; iteration += 1) {
    const wrapped = /^([*_`])(.+)\1$/.exec(normalized);
    if (!wrapped) break;
    normalized = wrapped[2].trim();
  }

  normalized = normalized.replace(/`/g, "").replace(/[\*_]/g, "");
  normalized = normalized.replace(/[.,;:!?]+$/, "").trim();
  return normalized.toLowerCase();
}

function isDisallowedPlaceholderAnswer(text) {
  const normalized = normalizePlaceholderAnswer(text);
  return normalized === "none" || normalized === "n/a";
}

function validateSuccessCriteriaSection(sections) {
  const section = sections.get("Success criteria") ?? "";
  const content = stripHtmlComments(section).trim();
  if (content === "") {
    return {
      ok: false,
      field: "## Success criteria",
      message:
        "In `## Success criteria`, write one sentence about what success looks like, then add a URL, command, package version, or observable behavior.",
    };
  }
  if (isDisallowedPlaceholderAnswer(content)) {
    return {
      ok: false,
      field: "## Success criteria",
      message:
        'In `## Success criteria`, write one sentence about what success looks like, then add a URL, command, package version, or observable behavior.',
    };
  }
  return { ok: true };
}

function validateOptionalSection(sections, sectionName) {
  const content = sections.get(sectionName);
  if (content == null) return { ok: true };
  if (isEffectivelyEmpty(content)) {
    return { ok: true };
  }
  return { ok: true };
}

function isEffectivelyEmpty(text) {
  return stripHtmlComments(text).trim() === "";
}

/**
 * Resolve the GitHub event payload path to a file under the runner temp directory.
 *
 * @param {string} eventPath - Value of `GITHUB_EVENT_PATH`.
 * @returns {string} Absolute path safe to read.
 */
function resolveGitHubEventPath(eventPath) {
  const resolvedPath = path.resolve(eventPath);
  const runnerRoot = path.resolve(
    process.env.RUNNER_TEMP || process.env.TEMP || process.env.TMPDIR || "/tmp",
  );

  if (
    resolvedPath !== runnerRoot &&
    !resolvedPath.startsWith(`${runnerRoot}${path.sep}`)
  ) {
    throw new Error(
      "Refusing to read GitHub event payload outside the runner temp directory",
    );
  }

  return resolvedPath;
}

function readBodyFromEnvironment() {
  if (process.env.PR_BODY != null) return process.env.PR_BODY;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (eventPath) {
    const resolvedEventPath = resolveGitHubEventPath(eventPath);
    const event = JSON.parse(fs.readFileSync(resolvedEventPath, "utf8"));
    return event.pull_request?.body ?? null;
  }
  const localBodyPath = path.join(__dirname, "tmp-pr-description-body.txt");
  if (fs.existsSync(localBodyPath)) return fs.readFileSync(localBodyPath, "utf8");
  return null;
}

function main() {
  const result = validatePrDescription(readBodyFromEnvironment());
  if (!result.ok) {
    console.error(result.message);
    console.error(`Problem field: ${result.field}`);
    process.exit(1);
  }
}

if (require.main === module) main();

module.exports = {
  validatePrDescription,
  stripHtmlComments,
  resolveGitHubEventPath,
};
