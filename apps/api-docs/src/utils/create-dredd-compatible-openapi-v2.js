const fs = require('fs');
const path = require('path');
const YAML = require('js-yaml');

const fileWithDescriptions = path.join(__dirname, "./../../docs/build/api-docs-output-v2.yaml")
const fileWithoutDescriptions = path.join(__dirname, "./../../docs/build/api-docs-output-v2-without-descriptions.yaml")

// Best-effort cleanup: a fresh checkout has no output file, and reruns must not
// keep a Dredd spec produced from an older document.
fs.rmSync(fileWithoutDescriptions, { force: true });

// TODO: Once Dredd can reliably consume OpenAPI v3 for this repo, remove this
// workaround and run it directly against the v3 document.
function removeDeepObjectFilterParameters(input) {
  const document = YAML.load(input);

  const isUnsupportedFilterParameter = (parameter) => {
    if (!parameter || parameter.in !== 'query' || parameter.name !== 'filter') {
      return false;
    }

    if (parameter.type === 'object') {
      return true;
    }

    return Boolean(
      parameter.schema &&
        (parameter.schema.type === 'object' ||
          (parameter.schema.$ref && parameter.schema.$ref.endsWith('FilterParameter')))
    );
  };

  const pruneParameters = (node) => {
    if (Array.isArray(node)) {
      return node.map(pruneParameters);
    }

    if (node && typeof node === 'object') {
      for (const key of Object.keys(node)) {
        const value = node[key];

        if (key === 'parameters' && Array.isArray(value)) {
          node[key] = value.filter((parameter) => !isUnsupportedFilterParameter(parameter));
          continue;
        }

        node[key] = pruneParameters(value);
      }
    }

    return node;
  };

  return YAML.dump(pruneParameters(document), {
    lineWidth: -1,
  });
}

var input = fs.readFileSync(fileWithDescriptions, 'utf8');
// Description refs span multiple lines, so a line-based sed cannot match the whole block.
var output = removeDeepObjectFilterParameters(
  input.replace(/description:\n.*\$ref: (>-\n|\s*).*\.\.\/spec\/descriptions\/.*\.md/g, '')
);
fs.writeFileSync(fileWithoutDescriptions, output);
