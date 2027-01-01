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
const EVIDENCE_SECTION = "Evidence of the problem";
/** Legacy heading accepted so open PRs still pass when someone edits the description. */
const LEGACY_EVIDENCE_SECTION = "Evidence";
const REQUIRED_SECTIONS = [
  ISSUES_RESOLVED_SECTION,
  "Problem and impact",
  EVIDENCE_SECTION,
  "Changes",
  "Success criteria",
  "Verification",
  "Risks",
];
const OPTIONAL_SECTIONS = ["Why this approach", "Follow-ups"];

const ISSUE_URL_PATTERN =
  /https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/issues\/\d+/i;
const ISSUE_REF_PATTERN = /#(\d+)/g;

const FIX_DESCRIPTION_HINT =
  "Edit the pull request description on GitHub; this check re-runs automatically when you save it (you do not need an empty commit).";

/**
 * @param {string | null | undefined} body Pull request description markdown.
 * @returns {{ ok: true } | { ok: false, problems: Array<{ field: string, message: string }>, field: string, message: string }}
 */
function validatePrDescription(body) {
  const problems = [];

  const recordFailure = (result) => {
    if (!result.ok) {
      problems.push({ field: result.field, message: result.message });
    }
  };

  if (body == null || String(body).trim() === "") {
    problems.push({
      field: "PR description",
      message:
        "Pull request description is missing or empty. Fill in the template in `.github/PULL_REQUEST_TEMPLATE.md`.",
    });
    return finalizeProblems(problems);
  }

  const visible = stripHtmlComments(String(body));
  const sections = parseSections(visible);

  for (const name of REQUIRED_SECTIONS) {
    const sectionResult =
      name === "Problem and impact"
        ? validateProblemSection(sections)
        : name === EVIDENCE_SECTION
          ? validateEvidenceSection(sections)
          : name === "Success criteria"
            ? validateSuccessCriteriaSection(sections)
            : validateRequiredSection(sections, name);
    recordFailure(sectionResult);
    if (name === ISSUES_RESOLVED_SECTION) {
      recordFailure(validateIssuesResolvedSection(sections));
    }
  }

  for (const name of OPTIONAL_SECTIONS) {
    recordFailure(validateOptionalSection(sections, name));
  }

  return finalizeProblems(problems);
}

/**
 * @param {Array<{ field: string, message: string }>} problems
 * @returns {{ errorAnnotations: string[], fixHint: string, stepSummaryMarkdown: string }}
 */
function formatValidationFailureOutput(problems) {
  const errorAnnotations = problems.map(
    (p) =>
      `::error title=PR description::${escapeWorkflowCommandMessage(p.message)}`,
  );
  const bulletList = problems.map((p) => `- ${p.message}`).join("\n");
  const stepSummaryMarkdown = [
    "## PR description validation failed",
    "",
    FIX_DESCRIPTION_HINT,
    "",
    bulletList,
    "",
  ].join("\n");
  return {
    errorAnnotations,
    fixHint: FIX_DESCRIPTION_HINT,
    stepSummaryMarkdown,
  };
}

function escapeWorkflowCommandMessage(text) {
  return String(text)
    .replace(/%/g, "%25")
    .replace(/\r/g, "%0D")
    .replace(/\n/g, "%0A");
}

function finalizeProblems(problems) {
  if (problems.length === 0) return { ok: true };
  return {
    ok: false,
    problems,
    field: problems[0].field,
    message: problems[0].message,
  };
}

function stripHtmlComments(text) {
  return text.replace(/<!--[\s\S]*?-->/g, "");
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

  const openFence = (line) => {
    const indent = /^( {0,3})/.exec(line);
    const rest = line.slice(indent[1].length);
    const backtickOpen = /^(`{3,})([^`]*)$/.exec(rest);
    if (backtickOpen) return { char: "`", len: backtickOpen[1].length };
    const tildeOpen = /^(~{3,})(.*)$/.exec(rest);
    if (tildeOpen) return { char: "~", len: tildeOpen[1].length };
    return null;
  };

  const closesFence = (line, open) => {
    const indent = /^( {0,3})/.exec(line);
    const rest = line.slice(indent[1].length);
    const ch = open.char === "`" ? "`" : "~";
    return new RegExp(`^${ch}{${open.len},}\\s*$`).test(rest);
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
  if (!sections.has(ISSUES_RESOLVED_SECTION)) {
    return { ok: true };
  }
  const searchText = stripHtmlComments(
    sections.get(ISSUES_RESOLVED_SECTION) ?? "",
  ).trim();
  if (searchText === "") {
    return { ok: true };
  }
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
  const hasNew = sections.has(EVIDENCE_SECTION);
  const hasLegacy = sections.has(LEGACY_EVIDENCE_SECTION);
  if (!hasNew && !hasLegacy) {
    const field = `## ${EVIDENCE_SECTION}`;
    return {
      ok: false,
      field,
      message: `Missing required section \`${field}\`.`,
    };
  }

  const newContent = hasNew ? sections.get(EVIDENCE_SECTION) ?? "" : "";
  const legacyContent = hasLegacy
    ? sections.get(LEGACY_EVIDENCE_SECTION) ?? ""
    : "";
  if (
    problemSectionHasSubstance(newContent) ||
    problemSectionHasSubstance(legacyContent)
  ) {
    return { ok: true };
  }

  const field = hasNew
    ? `## ${EVIDENCE_SECTION}`
    : `## ${LEGACY_EVIDENCE_SECTION}`;
  return {
    ok: false,
    field,
    message: `In \`${field}\`, add proof that the problem exists before this change: logs, error output, a link, or a screenshot. Describe what this PR does under Changes, not here.`,
  };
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
    const wrapped = /^([*_`])(.+)$/.exec(normalized);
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
  if (!sections.has("Success criteria")) {
    return {
      ok: false,
      field: "## Success criteria",
      message: "Missing required section `## Success criteria`.",
    };
  }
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
    const normalized = normalizePlaceholderAnswer(content);
    const label = normalized === "n/a" ? "`N/A`" : "`None`";
    return {
      ok: false,
      field: "## Success criteria",
      message: `In \`## Success criteria\`, ${label} is not accepted. Write one sentence about what success looks like, then add a URL, command, package version, or observable behavior.`,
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

function readBodyFromEnvironment() {
  if (process.env.PR_BODY != null) return process.env.PR_BODY;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (eventPath) {
    const event = JSON.parse(fs.readFileSync(eventPath, "utf8"));
    return event.pull_request?.body ?? null;
  }
  const localBodyPath = path.join(__dirname, "tmp-pr-description-body.txt");
  if (fs.existsSync(localBodyPath)) return fs.readFileSync(localBodyPath, "utf8");
  return null;
}

function main() {
  const result = validatePrDescription(readBodyFromEnvironment());
  if (!result.ok) {
    const output = formatValidationFailureOutput(result.problems);
    for (const line of output.errorAnnotations) {
      console.error(line);
    }
    console.error(output.fixHint);
    const summaryPath = process.env.GITHUB_STEP_SUMMARY;
    if (summaryPath) {
      try {
        fs.appendFileSync(summaryPath, output.stepSummaryMarkdown);
      } catch {
        // Step summary is optional; annotations already tell the contributor what to fix.
      }
    }
    process.exit(1);
  }
}

if (require.main === module) main();

module.exports = {
  validatePrDescription,
  stripHtmlComments,
  formatValidationFailureOutput,
  escapeWorkflowCommandMessage,
};
