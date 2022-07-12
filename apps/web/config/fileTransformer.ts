
// The fileTransformer is responsible for handling files that Jest cannot, such as images, replacing the imported value with the filename.

const path = require('path')

module.exports = {
  process(sourceText, sourcePath, options) {
    return {
      code: `module.exports = ${JSON.stringify(path.basename(sourcePath))};`,
    }
  },
}
