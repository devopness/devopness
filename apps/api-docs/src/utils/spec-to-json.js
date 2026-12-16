const fs = require("fs");
const path = require("path");
const YAML = require("js-yaml");

const root = path.resolve(__dirname, "..", "..");
const source = path.join(root, "docs/build/api-docs-output.yaml");
const destination = path.join(root, "docs/build/spec.json");

const document = YAML.load(fs.readFileSync(source, "utf8"));

// No trailing newline, to keep the generated JSON byte-identical to the committed artifact.
fs.writeFileSync(destination, JSON.stringify(document, null, 2));
