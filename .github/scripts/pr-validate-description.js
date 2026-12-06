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
  "Problem",
  "Changes",
  "Success criteria",
  "Verification",
];
const OPTIONAL_SECTIONS = [
  "Why this approach",
  "Risks",
  "Follow-ups",
];

const ISSUE_URL_PATTERN =
  /https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/issues\/\d+/i;
const ISSUE_REF_PATTERN = /#(\d+)/g;

/**
 * @param {string | null | undefined} body
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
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
      name === "Problem"
        ? validateProblemSection(sections)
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

function stripHtmlComments(text) {
  return text.replace(/<!--[\s\S]*?-->/g, "");
}

/**
 * @param {string} text
 * @returns {Map<string, string>}
 */
function parseSections(text) {
  const sections = new Map();
  const lines = text.split(/\r?\n/);
  let currentHeading = "";
  const buffer = [];
  /** @type {{ char: string, len: number } | null} */
  let fence = null;

  const flush = () => {
    sections.set(currentHeading, buffer.join("\n").trim());
    buffer.length = 0;
  };

  /**
   * @param {string} line
   * @returns {{ char: string, len: number } | null}
   */
  const openFence = (line) => {
    const indent = /^( {0,3})/.exec(line);
    const rest = line.slice(indent[1].length);
    const backtickOpen = /^(`{3,})([^`]*)$/.exec(rest);
    if (backtickOpen) {
      return { char: "`", len: backtickOpen[1].length };
    }
    const tildeOpen = /^(~{3,})(.*)$/.exec(rest);
    if (tildeOpen) {
      return { char: "~", len: tildeOpen[1].length };
    }
    return null;
  };

  /**
   * @param {string} line
   * @param {{ char: string, len: number }} open
   */
  const closesFence = (line, open) => {
    const indent = /^( {0,3})/.exec(line);
    const rest = line.slice(indent[1].length);
    const ch = open.char === "`" ? "`" : "~";
    return new RegExp(`^${ch}{${open.len},}\\s*$`).test(rest);
  };

  for (const line of lines) {
    if (fence) {
      buffer.push(line);
      if (closesFence(line, fence)) {
        fence = null;
      }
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

/**
 * @param {Map<string, string>} sections
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
function validateIssuesResolvedSection(sections) {
  const searchText = stripHtmlComments(
    sections.get(ISSUES_RESOLVED_SECTION) ?? "",
  ).trim();

  const refs = [...searchText.matchAll(ISSUE_REF_PATTERN)].map((m) =>
    Number(m[1]),
  );

  if (refs.includes(TEMPLATE_PLACEHOLDER_ISSUE_NUM)) {
    return {
      ok: false,
      field: `## ${ISSUES_RESOLVED_SECTION}`,
      message:
        'Replace the template placeholder `Closes #123` with a real issue (`Closes #<number>`), a full GitHub issue URL, or `N/A`.',
    };
  }

  if (/\bN\/A\b/i.test(searchText)) {
    return { ok: true };
  }

  if (ISSUE_URL_PATTERN.test(searchText)) {
    return { ok: true };
  }

  if (refs.length > 0) {
    return { ok: true };
  }

  return {
    ok: false,
    field: `## ${ISSUES_RESOLVED_SECTION}`,
    message:
      `In \`## ${ISSUES_RESOLVED_SECTION}\`, add \`Closes #<number>\`, a full \`https://github.com/<owner>/<repo>/issues/<n>\` URL, or \`N/A\` (outside HTML comments).`,
  };
}

/**
 * True when Problem has visible text beyond empty `###` subsection headings and HTML comments.
 * @param {string} content
 * @returns {boolean}
 */
function problemSectionHasSubstance(content) {
  let visible = stripHtmlComments(content).trim();
  if (visible === "") {
    return false;
  }
  visible = visible.replace(/^###\s+.+$/gm, "").trim();
  return visible !== "";
}

/**
 * @param {Map<string, string>} sections
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
function validateProblemSection(sections) {
  if (!sections.has("Problem")) {
    return {
      ok: false,
      field: "## Problem",
      message: "Missing required section `## Problem`.",
    };
  }

  const raw = sections.get("Problem") ?? "";
  if (!problemSectionHasSubstance(raw)) {
    return {
      ok: false,
      field: "## Problem",
      message:
        "`## Problem` must describe this pull request; template comments alone are not enough.",
    };
  }

  return { ok: true };
}

/**
 * @param {Map<string, string>} sections
 * @param {string} name
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
function validateRequiredSection(sections, name) {
  if (!sections.has(name)) {
    return {
      ok: false,
      field: `## ${name}`,
      message: `Missing required section \`## ${name}\`.`,
    };
  }

  const content = (sections.get(name) ?? "").trim();
  if (content === "") {
    return {
      ok: false,
      field: `## ${name}`,
      message: `\`## ${name}\` must describe this pull request; template comments alone are not enough.`,
    };
  }

  return { ok: true };
}

/**
 * @param {Map<string, string>} sections
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
function normalizePlaceholderAnswer(text) {
  let s = String(text).trim();
  s = s.replace(/^[-*+]\s+/, "");
  s = s.replace(/^\d+\.\s+/, "");
  for (let i = 0; i < 3; i++) {
    const wrapped = /^([*_`])(.+)\1$/.exec(s);
    if (!wrapped) break;
    s = wrapped[2].trim();
  }
  s = s.replace(/`/g, "").replace(/[*_]/g, "");
  s = s.replace(/[.,;:!?]+$/, "").trim();
  return s.toLowerCase();
}

function isDisallowedPlaceholderAnswer(text) {
  const normalized = normalizePlaceholderAnswer(text);
  return normalized === "none" || normalized === "n/a";
}

function validateSuccessCriteriaSection(sections) {
  const content = (sections.get("Success criteria") ?? "").trim();

  if (isDisallowedPlaceholderAnswer(content)) {
    return {
      ok: false,
      field: "## Success criteria",
      message:
        "`## Success criteria` must state how to confirm this works after release; `None` and `N/A` are not accepted.",
    };
  }

  return { ok: true };
}

/**
 * @param {Map<string, string>} sections
 * @param {string} name
 * @returns {{ ok: true } | { ok: false, field: string, message: string }}
 */
function validateOptionalSection(sections, name) {
  if (!sections.has(name)) {
    return { ok: true };
  }

  const content = (sections.get(name) ?? "").trim();
  if (content === "") {
    return {
      ok: false,
      field: `## ${name}`,
      message: `\`## ${name}\` is present but empty. Add content or \`None\`.`,
    };
  }

  return { ok: true };
}

function fail(fieldName, message) {
  console.log(`❌ ${fieldName}:
  > ${message}`);
  process.exitCode = 1;
}

function pass(fieldName, message) {
  console.log(`✅ ${fieldName}:
  > ${message}`);
}

/**
 * @returns {string | null | undefined}
 */
function loadPrBody() {
  if (process.env.PR_BODY !== undefined) {
    return process.env.PR_BODY;
  }

  const localBodyPath = path.join(__dirname, "tmp-pr-description-body.txt");
  if (fs.existsSync(localBodyPath)) {
    return fs.readFileSync(localBodyPath, "utf8");
  }

  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath || !fs.existsSync(eventPath)) {
    throw new Error(
      "PR body not found: set PR_BODY, write tmp-pr-description-body.txt, or run in GitHub Actions with GITHUB_EVENT_PATH.",
    );
  }

  const event = JSON.parse(fs.readFileSync(eventPath, "utf8"));
  return event.pull_request?.body;
}

function main() {
  const body = loadPrBody();
  const result = validatePrDescription(body);

  if (!result.ok) {
    fail(result.field, result.message);
    return;
  }

  pass("PR description", "All required sections and issue link are present.");
}

if (require.main === module) {
  main();
}

module.exports = {
  validatePrDescription,
  stripHtmlComments,
  parseSections,
};