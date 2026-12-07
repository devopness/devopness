const assert = require("node:assert/strict");
const { evaluate } = require("./dependabot-auto-merge-eligibility");

const patchDep = {
  directory: "/packages/sdks/python",
  updateType: "version-update:semver-patch",
};

function test(name, fn) {
  try {
    fn();
    console.log(`ok ${name}`);
  } catch (error) {
    console.error(`not ok ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

test("version-update patch on /docs still auto-merges", () => {
  const result = evaluate({
    dependenciesJson: JSON.stringify([
      { directory: "/docs", updateType: "version-update:semver-patch" },
    ]),
    directory: "/docs",
    labelsJson: "[]",
  });
  assert.equal(result.shouldAutoMerge, true);
  assert.equal(result.security, false);
});

test("security patch on python SDK auto-merges", () => {
  const result = evaluate({
    dependenciesJson: JSON.stringify([patchDep]),
    directory: "/packages/sdks/python",
    dependencyGroup: "security",
    labelsJson: "[]",
  });
  assert.equal(result.shouldAutoMerge, true);
  assert.equal(result.security, true);
});

test("security patch on /docs does not auto-merge", () => {
  const result = evaluate({
    dependenciesJson: JSON.stringify([
      { directory: "/docs", updateType: "version-update:semver-patch" },
    ]),
    directory: "/docs",
    dependencyGroup: "security",
    labelsJson: "[]",
  });
  assert.equal(result.shouldAutoMerge, false);
});

test("security major on root does not auto-merge", () => {
  const result = evaluate({
    dependenciesJson: JSON.stringify([
      {
        directory: "/",
        updateType: "version-update:semver-major",
      },
    ]),
    directory: "/",
    dependencyGroup: "security",
    labelsJson: "[]",
  });
  assert.equal(result.shouldAutoMerge, false);
});

test("security label without group on javascript SDK auto-merges for minor", () => {
  const result = evaluate({
    dependenciesJson: JSON.stringify([
      {
        directory: "/packages/sdks/javascript",
        updateType: "version-update:semver-minor",
      },
    ]),
    directory: "/packages/sdks/javascript",
    labelsJson: JSON.stringify([{ name: "security" }]),
  });
  assert.equal(result.shouldAutoMerge, true);
});

if (process.exitCode) process.exit(process.exitCode);