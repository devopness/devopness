/**
 * Custom Jest Transformer for Vite `import.meta.env` compatibility.
 *
 * TODO: [FUTURE IMPROVEMENT - Vitest Migration] This is a temporary solution.
 * While we continue to use Jest as our primary testing tool, migrating to Vitest in the future
 * is a recommended suggestion. Vitest offers native ESM support, avoids Babel plugins, and
 * natively shares the Vite configuration.
 *
 * For now, this transformer wraps `ts-jest` to perform a simple string replacement of `import.meta.env`
 * to `process.env`. This avoids the need for heavy Babel plugins (like babel-plugin-transform-vite-meta-env)
 * that conflict with ts-jest's JSX compilation and `jest.mock()` AST hoisting rules.
 *
 * When the test infrastructure is fully migrated from Jest to Vitest:
 * 1. Delete this entire file (`tests/importMetaTransformer.js`).
 * 2. Remove its reference from the `transform` array in `jest.config.js`.
 */
const tsJest = require('ts-jest')

module.exports = {
  createTransformer(options) {
    const transformer = tsJest.default
      ? tsJest.default.createTransformer(options)
      : tsJest.createTransformer(options)

    return {
      canInstrument: true,
      process(sourceText, sourcePath, jestOptions) {
        const result = transformer.process(sourceText, sourcePath, jestOptions)
        if (!result) return result

        const code = typeof result === 'string' ? result : result.code

        // Use regex replacement instead of complex Babel AST transforms
        // which avoids interfering with ts-jest's built-in jsx compilation and hoisting
        if (code.includes('import.meta.env')) {
          const newCode = code.replace(/import\.meta\.env/g, 'process.env')
          if (typeof result === 'string') return newCode
          return { ...result, code: newCode }
        }
        return result
      },
      processAsync(sourceText, sourcePath, jestOptions) {
        if (transformer.processAsync) {
          return transformer
            .processAsync(sourceText, sourcePath, jestOptions)
            .then((result) => {
              if (!result) return result
              const code = typeof result === 'string' ? result : result.code
              if (code.includes('import.meta.env')) {
                const newCode = code.replace(
                  /import\.meta\.env/g,
                  'process.env'
                )
                if (typeof result === 'string') return newCode
                return { ...result, code: newCode }
              }
              return result
            })
        }
        return Promise.resolve(
          this.process(sourceText, sourcePath, jestOptions)
        )
      },
      getCacheKey(sourceText, sourcePath, jestOptions) {
        if (transformer.getCacheKey) {
          return transformer.getCacheKey(sourceText, sourcePath, jestOptions)
        }
        return sourceText
      },
      getCacheKeyAsync(sourceText, sourcePath, jestOptions) {
        if (transformer.getCacheKeyAsync) {
          return transformer.getCacheKeyAsync(
            sourceText,
            sourcePath,
            jestOptions
          )
        }
        return Promise.resolve(
          this.getCacheKey(sourceText, sourcePath, jestOptions)
        )
      },
    }
  },
}
