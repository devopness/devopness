import path from 'node:path'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  build: {
    outDir: 'build',
  },
  fmt: {
    ignorePatterns: [
      'package-lock.json',
      'yarn.lock',
      'node_modules',
      'dist',
      '*.yml',
      '*.yaml',
      '.eslintignore',
      '.prettierignore',
      '.gitignore',
      '**/routeTree.gen.ts',
    ],
    printWidth: 80,
    semi: false,
    singleAttributePerLine: true,
    singleQuote: true,
    sortPackageJson: {
      sortScripts: true,
    },
    trailingComma: 'es5',
  },
  lint: {
    rules: {
      'eslint/no-constant-binary-expression': 'off',
      'eslint/no-constant-condition': 'off',
      'eslint/no-duplicate-case': 'off',
      'eslint/no-empty-pattern': 'off',
      'eslint/no-extra-boolean-cast': 'off',
      'eslint/no-unused-expressions': 'off',
      'eslint/no-unused-vars': 'off',
      'eslint/no-useless-catch': 'off',
      'oxc/const-comparisons': 'off',
    },
  },
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react({
      // Enable styled-components support (matching Next.js config)
      babel: {
        plugins: [
          [
            'babel-plugin-styled-components',
            {
              displayName: true,
              fileName: true,
            },
          ],
        ],
      },
    }),
    nodePolyfills({
      // Polyfill Node.js built-ins to fix errors from packages like @devopness/sdk-js and path-browserify
      // TODO: Review tree-shaking and remove these once @devopness/sdk-js completely drops Node.js
      // built-in API dependencies (like 'querystring', 'path', etc) in favor of universal web browser APIs.
      // See: https://github.com/devopness/devopness/issues/2721
      include: ['path', 'querystring', 'process', 'util', 'url'],
      globals: {
        process: true,
      },
    }),
  ],
  resolve: {
    alias: {
      // Background: Vite ignores Node built-in like `querystring` and warns about externalization.
      // We explicitly bypass Vite's built-in externalization warning by using an absolute path to the es3 browser polyfill
      // because `@devopness/sdk-js` still requires it.
      // TODO: Remove this once @devopness/sdk-js completely drops Node.js built-in API dependencies
      // in favor of universal web browser APIs. See: https://github.com/devopness/devopness/issues/2721
      querystring: path.resolve(__dirname, 'node_modules/querystring-es3'),
      // Match path aliases from tsconfig.json and webpack config
      '@components': path.resolve(__dirname, './src/components'),
      src: path.resolve(__dirname, './src'),
      app: path.resolve(__dirname, './src/app'),
      assets: path.resolve(__dirname, './src/assets'),
      '@assets': path.resolve(__dirname, './src/assets'),
      'tests-utils/custom-render': path.resolve(
        __dirname,
        './tests/custom-render.tsx'
      ),
      'tests-utils/msw': path.resolve(__dirname, './tests/msw/paths'),
      'tests-utils/server': path.resolve(__dirname, './tests/msw/server.ts'),
      '@hooks/static': path.resolve(
        __dirname,
        './src/services/hooks/static/index.ts'
      ),
    },
  },
})
