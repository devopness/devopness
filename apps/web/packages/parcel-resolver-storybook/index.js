// This file is inspired in https://github.com/adobe/react-spectrum/blob/main/packages/dev/parcel-resolver-storybook/StorybookResolver.js
/* eslint-disable prefer-arrow/prefer-arrow-functions */
const { Resolver } = require('@parcel/plugin')

module.exports = new Resolver({
  async resolve({ specifier }) {
    if (specifier === 'react-dom/client') {
      let specifier = 'react-dom/index.js'
      return {
        filePath: __dirname + '/react.js',
        code: `
        export * from '${specifier}';
        export * as default from '${specifier}'
        `,
      }
    }
  },
})
