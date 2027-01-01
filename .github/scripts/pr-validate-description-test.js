#!/usr/bin/env node
/**
 * Regression tests for pr-validate-description.js
 *
 * Usage:
 *   node .github/scripts/pr-validate-description-test.js
 */

/* eslint-disable no-console */
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const {
  validatePrDescription,
  stripHtmlComments,
  formatValidationFailureOutput,
  escapeWorkflowCommandMessage,
} = require("./pr-validate-description.js");

const { spawnSync } = require("child_process");
const SCRIPT_PATH = path.join(__dirname, "pr-validate-description.js");

function runValidatorCli(envOverrides) {
  return spawnSync(process.execPath, [SCRIPT_PATH], {
    env: { ...process.env, ...envOverrides },
    encoding: "utf8",
  });
}

const TEMPLATE_PATH = path.join(
  __dirname,
  "..",
  "PULL_REQUEST_TEMPLATE.md",
);

const FIXTURE = path.join(
  __dirname,
  "pr-validate-description-test-fixture.json",
);
const fixture = JSON.parse(fs.readFileSync(FIXTURE, "utf8"));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (err) {
    console.log(`❌ ${name}: ${err.message}`);
    failed++;
  }
}

console.log("");
console.log("pr-validate-description tests");
console.log("─".repeat(50));
console.log("");

test("valid full body passes", () => {
  const result = validatePrDescription(fixture.validFull);
  assert.strictEqual(result.ok, true);
});

test("N/A issue link passes", () => {
  const result = validatePrDescription(fixture.validNA);
  assert.strictEqual(result.ok, true);
});

test("full GitHub issue URL passes", () => {
  const result = validatePrDescription(fixture.validIssueUrl);
  assert.strictEqual(result.ok, true);
});

test("missing Issues resolved section fails", () => {
  const result = validatePrDescription(fixture.missingIssue);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
});

test("empty Issues resolved section fails", () => {
  const result = validatePrDescription(fixture.emptyIssue);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
  assert.strictEqual(result.problems.length, 1);
});

test("issue reference only inside HTML comment fails", () => {
  const result = validatePrDescription(fixture.issueOnlyInComment);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
});

test("empty Problem section fails", () => {
  const result = validatePrDescription(fixture.emptyProblem);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Problem and impact");
});

test("empty Changes section fails", () => {
  const result = validatePrDescription(fixture.emptyChanges);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Changes");
});

test("empty Verification section fails", () => {
  const result = validatePrDescription(fixture.emptyVerification);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Verification");
});

test("untouched template text fails", () => {
  const result = validatePrDescription(fixture.untouchedTemplate);
  assert.strictEqual(result.ok, false);
  if (result.ok) return;
  assert.ok(
    result.field === "## Issues resolved by this PR" ||
      result.field === "## Problem and impact",
    `Expected ## Issues resolved by this PR or ## Problem failure, got ${result.field}`,
  );
});

test('optional sections set to "None" pass', () => {
  const result = validatePrDescription(fixture.optionalNone);
  assert.strictEqual(result.ok, true);
});

test("optional Why this approach, Risks, and Follow-ups may be omitted", () => {
  const result = validatePrDescription(fixture.optionalOmitted);
  assert.strictEqual(result.ok, true);
});

test("new template style filled body passes", () => {
  const result = validatePrDescription(fixture.validNewTemplateStyle);
  assert.strictEqual(result.ok, true);
});

test("Problem with only empty Evidence subsection fails", () => {
  const result = validatePrDescription(fixture.problemOnlyEmptyEvidence);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Evidence");
});

test("Problem with only Evidence subsection that is HTML comments fails", () => {
  const result = validatePrDescription(fixture.problemOnlyEmptyEvidenceWithComment);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Evidence");
});

test("Evidence of the problem section with substance passes", () => {
  const result = validatePrDescription(fixture.validEvidenceOfTheProblem);
  assert.strictEqual(result.ok, true);
});

test("legacy Evidence heading still passes", () => {
  const result = validatePrDescription(fixture.validFull);
  assert.strictEqual(result.ok, true);
});

test("missing Evidence section fails with new heading in message", () => {
  const result = validatePrDescription(fixture.missingEvidenceSection);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Evidence of the problem");
  assert.match(result.message, /Evidence of the problem/);
});

test("empty new Evidence section passes when legacy Evidence has proof", () => {
  const result = validatePrDescription(fixture.newEvidenceEmptyLegacyHasProof);
  assert.strictEqual(result.ok, true);
});

test("empty legacy Evidence fails with legacy heading in message", () => {
  const result = validatePrDescription(fixture.legacyEvidenceEmpty);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Evidence");
  assert.match(result.message, /`## Evidence`/);
});

test("unfilled PULL_REQUEST_TEMPLATE.md fails validation", () => {
  const templateBody = fs.readFileSync(TEMPLATE_PATH, "utf8");
  const visible = stripHtmlComments(templateBody).trim();
  assert.notStrictEqual(visible, "", "template should have visible headings");
  const result = validatePrDescription(templateBody);
  assert.strictEqual(result.ok, false);
});

test("missing Success criteria section fails", () => {
  const result = validatePrDescription(fixture.missingSuccessCriteria);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test("empty Success criteria section fails", () => {
  const result = validatePrDescription(fixture.emptySuccessCriteria);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test('Success criteria set to "None" fails', () => {
  const result = validatePrDescription(fixture.successCriteriaNone);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test('Success criteria set to "N/A" fails', () => {
  const result = validatePrDescription(fixture.successCriteriaNA);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test("headings inside fenced code under Verification do not split sections", () => {
  const result = validatePrDescription(fixture.fencedHeadingsInVerification);
  assert.strictEqual(result.ok, true);
});

test("```markdown fence with ## inside does not split sections", () => {
  const result = validatePrDescription(fixture.fencedMarkdownInfoString);
  assert.strictEqual(result.ok, true);
});

test("~~~text fence with ## inside does not split sections", () => {
  const result = validatePrDescription(fixture.fencedTildeInfoString);
  assert.strictEqual(result.ok, true);
});

test("template issue #123 fails when a real issue is also listed", () => {
  const result = validatePrDescription(fixture.placeholder123WithRealIssue);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
});

test("template issue #123 fails when a GitHub issue URL is also present", () => {
  const result = validatePrDescription(fixture.placeholder123WithIssueUrl);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
});

test("template issue #123 fails when N/A is also present", () => {
  const result = validatePrDescription(fixture.placeholder123WithNA);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Issues resolved by this PR");
});

test("Success criteria markdown-wrapped N/A fails", () => {
  const result = validatePrDescription(fixture.successCriteriaWrappedNone);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test("Success criteria lowercase n/a with punctuation fails", () => {
  const result = validatePrDescription(fixture.successCriteriaLowercaseNone);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "## Success criteria");
});

test("null body fails", () => {
  const result = validatePrDescription(fixture.nullBody);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "PR description");
});

test("empty body fails", () => {
  const result = validatePrDescription(fixture.emptyBody);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.field, "PR description");
});

test("multiple validation failures reported at once", () => {
  const body = [
    "## Issues resolved by this PR",
    "",
    "## Problem and impact",
    "",
    "## Evidence of the problem",
    "",
    "## Changes",
    "",
    "## Success criteria",
    "",
    "## Verification",
    "",
    "## Risks",
    "",
  ].join("\n");
  const result = validatePrDescription(body);
  assert.strictEqual(result.ok, false);
  const expected = [
    {
      field: "## Issues resolved by this PR",
      message:
        "In `## Issues resolved by this PR`, add real content.",
    },
    {
      field: "## Problem and impact",
      message:
        "In `## Problem and impact`, explain who is affected and what they cannot do today or what breaks for them.",
    },
    {
      field: "## Evidence of the problem",
      message:
        "In `## Evidence of the problem`, add proof that the problem exists before this change: logs, error output, a link, or a screenshot. Describe what this PR does under Changes, not here.",
    },
    {
      field: "## Changes",
      message: "In `## Changes`, add real content.",
    },
    {
      field: "## Success criteria",
      message:
        "In `## Success criteria`, write one sentence about what success looks like, then add a URL, command, package version, or observable behavior.",
    },
    {
      field: "## Verification",
      message: "In `## Verification`, add real content.",
    },
    {
      field: "## Risks",
      message: "In `## Risks`, add real content.",
    },
  ];
  assert.deepStrictEqual(result.problems, expected);
});

test("Success criteria N/A message is distinct from empty section", () => {
  const emptyResult = validatePrDescription(fixture.emptySuccessCriteria);
  const naResult = validatePrDescription(fixture.successCriteriaNA);
  assert.strictEqual(emptyResult.ok, false);
  assert.strictEqual(naResult.ok, false);
  const emptyMsg = emptyResult.problems.find(
    (p) => p.field === "## Success criteria",
  ).message;
  const naMsg = naResult.problems.find(
    (p) => p.field === "## Success criteria",
  ).message;
  assert.notStrictEqual(emptyMsg, naMsg);
  assert.match(naMsg, /N\/A/i);
  assert.doesNotMatch(emptyMsg, /not allowed|not accepted/i);
});

test("formatValidationFailureOutput emits one Actions error annotation per problem", () => {
  const problems = [
    { field: "## Changes", message: "In `## Changes`, add real content." },
    { field: "## Verification", message: "In `## Verification`, add real content." },
  ];
  const output = formatValidationFailureOutput(problems);
  assert.strictEqual(output.errorAnnotations.length, 2);
  for (const line of output.errorAnnotations) {
    assert.match(line, /^::error title=PR description::/);
  }
  const joined = output.errorAnnotations.join("\n");
  assert.ok(joined.includes("Changes"));
  assert.ok(joined.includes("Verification"));
  assert.match(output.fixHint, /edit the pull request description/i);
  assert.match(output.fixHint, /re-runs automatically/i);
  assert.strictEqual(
    (output.fixHint.match(/re-runs automatically/gi) || []).length,
    1,
  );
  for (const p of problems) {
    assert.doesNotMatch(p.message, /re-runs automatically/i);
  }
});

test("formatValidationFailureOutput builds step summary markdown list", () => {
  const problems = [
    { field: "## Changes", message: "In `## Changes`, add real content." },
  ];
  const output = formatValidationFailureOutput(problems);
  assert.match(output.stepSummaryMarkdown, /^## PR description validation failed/);
  assert.match(output.stepSummaryMarkdown, /edit the pull request description/i);
  assert.doesNotMatch(output.stepSummaryMarkdown, /\*\*## Changes\*\*/);
  assert.match(output.stepSummaryMarkdown, /- In `## Changes`, add real content\./);
});

test("escapeWorkflowCommandMessage encodes percent and line breaks for Actions", () => {
  assert.strictEqual(
    escapeWorkflowCommandMessage("100% on\r\none line"),
    "100%25 on%0D%0Aone line",
  );
});

test("formatValidationFailureOutput escapes annotation message", () => {
  const problems = [
    {
      field: "## Evidence of the problem",
      message: "Line1\nLine2% done",
    },
  ];
  const output = formatValidationFailureOutput(problems);
  assert.strictEqual(output.errorAnnotations.length, 1);
  assert.match(output.errorAnnotations[0], /%0A/);
  assert.match(output.errorAnnotations[0], /%25/);
});

test("main writes step summary file when GITHUB_STEP_SUMMARY is set", () => {
  const summaryPath = path.join(
    __dirname,
    "tmp-pr-validate-step-summary-test.md",
  );
  try {
    if (fs.existsSync(summaryPath)) fs.unlinkSync(summaryPath);
    const run = runValidatorCli({
      PR_BODY: fixture.emptyChanges,
      GITHUB_STEP_SUMMARY: summaryPath,
    });
    assert.notStrictEqual(run.status, 0);
    assert.ok(fs.existsSync(summaryPath));
    const summary = fs.readFileSync(summaryPath, "utf8");
    assert.match(summary, /PR description validation failed/);
    assert.match(summary, /add real content/);
    assert.match(run.stderr, /^::error title=PR description::/m);
  } finally {
    if (fs.existsSync(summaryPath)) fs.unlinkSync(summaryPath);
  }
});

test("main prints annotations and exits 1 when GITHUB_STEP_SUMMARY is unset", () => {
  const run = runValidatorCli({
    PR_BODY: fixture.emptyChanges,
    GITHUB_STEP_SUMMARY: "",
  });
  assert.strictEqual(run.status, 1);
  assert.match(run.stderr, /^::error title=PR description::/m);
  assert.match(run.stderr, /re-runs automatically/i);
});

test("main still prints annotations when step summary path is not writable", () => {
  const dirPath = path.join(__dirname, "tmp-pr-validate-step-summary-dir");
  fs.mkdirSync(dirPath, { recursive: true });
  try {
    const run = runValidatorCli({
      PR_BODY: fixture.emptyChanges,
      GITHUB_STEP_SUMMARY: dirPath,
    });
    assert.strictEqual(run.status, 1);
    assert.match(run.stderr, /^::error title=PR description::/m);
  } finally {
    fs.rmdirSync(dirPath);
  }
});

console.log("");
console.log(`${passed + failed} test(s): ${passed} passed, ${failed} failed`);
console.log("");

if (failed > 0) process.exitCode = 1;