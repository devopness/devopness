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
} = require("./pr-validate-description.js");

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
    "N/A",
    "",
    "## Problem and impact",
    "",
    "",
    "## Evidence",
    "Logs show the failure.",
    "",
    "## Changes",
    "",
    "",
    "## Success criteria",
    "Users see the fix.",
    "",
    "## Verification",
    "Ran tests.",
    "",
    "## Risks",
    "Low.",
    "",
  ].join("\n");
  const result = validatePrDescription(body);
  assert.strictEqual(result.ok, false);
  assert.ok(Array.isArray(result.problems));
  assert.ok(result.problems.length >= 2, "expected at least two problems");
  const fields = result.problems.map((p) => p.field);
  assert.ok(fields.includes("## Problem and impact"));
  assert.ok(fields.includes("## Changes"));
});

test("Success criteria N/A message is distinct from empty section", () => {
  const emptyResult = validatePrDescription(fixture.emptySuccessCriteria);
  const naResult = validatePrDescription(fixture.successCriteriaNA);
  assert.strictEqual(emptyResult.ok, false);
  assert.strictEqual(naResult.ok, false);
  const emptyMsg = emptyResult.problems
    ? emptyResult.problems.find((p) => p.field === "## Success criteria").message
    : emptyResult.message;
  const naMsg = naResult.problems
    ? naResult.problems.find((p) => p.field === "## Success criteria").message
    : naResult.message;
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
  assert.match(output.stepSummaryMarkdown, /\*\*## Changes\*\*/);
  assert.match(output.stepSummaryMarkdown, /add real content/);
});

test("main writes step summary file when GITHUB_STEP_SUMMARY is set", () => {
  const summaryPath = path.join(
    __dirname,
    "tmp-pr-validate-step-summary-test.md",
  );
  try {
    if (fs.existsSync(summaryPath)) fs.unlinkSync(summaryPath);
    const { spawnSync } = require("child_process");
    const scriptPath = path.join(__dirname, "pr-validate-description.js");
    const run = spawnSync(
      process.execPath,
      [scriptPath],
      {
        env: {
          ...process.env,
          PR_BODY: fixture.emptyChanges,
          GITHUB_STEP_SUMMARY: summaryPath,
        },
        encoding: "utf8",
      },
    );
    assert.notStrictEqual(run.status, 0);
    assert.ok(fs.existsSync(summaryPath));
    const summary = fs.readFileSync(summaryPath, "utf8");
    assert.match(summary, /PR description validation failed/);
    assert.match(summary, /## Changes/);
    assert.match(run.stderr, /^::error title=PR description::/m);
  } finally {
    if (fs.existsSync(summaryPath)) fs.unlinkSync(summaryPath);
  }
});

console.log("");
console.log(`${passed + failed} test(s): ${passed} passed, ${failed} failed`);
console.log("");

if (failed > 0) process.exitCode = 1;