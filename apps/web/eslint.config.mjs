import pluginNext from '@next/eslint-plugin-next'
import eslintTypescript from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintImport from 'eslint-plugin-import'
import prettier from 'eslint-plugin-prettier'
import prettierConfig from 'eslint-plugin-prettier/recommended' // Import Prettier config

import reactHooks from 'eslint-plugin-react-hooks'
import storybook from 'eslint-plugin-storybook'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

const eslintConfig = defineConfig([
  prettierConfig, // Add Prettier config to the extends array

  // Global ignores
  globalIgnores([
    'node_modules/**',
    '.github/**',

    // Next.js folders:
    '.next/**',
    'build/**',
    'out/**',
    'public/**',
    'next-env.d.ts',

    // Storybook build output:
    'storybook-static/**',
    // Mocks are temporary files that should be removed in a near future, so no need to bother with them.
    '.storybook/mocks/**',
    // Tanstack Router generated files
    '**/routeTree.gen.ts',
  ]),

  // Global linter settings
  {
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
    plugins: {
      '@next/next': pluginNext,
    },
  },

  // Base JS/TS config
  {
    files: [
      '**/*.{js,jsx,mjs,ts,tsx}',
    ],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2020,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        es6: true,
      },
    },
    plugins: {
      '@next/next': pluginNext,
      'react-hooks': reactHooks,
      import: eslintImport,
      prettier,
      '@typescript-eslint': eslintTypescript,
    },
    rules: {
      'prettier/prettier': 'error', // Prettier errors show up in ESLint output
      camelcase: 'off',
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals'].rules,
      ...prettier.configs.recommended.rules,
      ...eslintTypescript.configs.recommended.rules,

      // TO DO: enable/remove the `off` rules, one at a time, and fix warnings and errors in all files.
      // Goal is to just use prettier/eslint defaults and reduce the amount of rules we need to maintain.
      'no-console': 'warn', // Warning for console.log
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@next/next/no-img-element': 'off',

      // Prettier conflict resolution - must come LAST to override conflicting rules
      ...eslintConfigPrettier.rules,
    },
  },

  // TypeScript-specific overrides
  {
    files: [
      '**/*.+(ts|tsx)',
    ],
    plugins: {
      '@typescript-eslint': eslintTypescript,
    },
    languageOptions: {
      parser: tsParser,
    },
    rules: {},
  },

  // Jest test files: enable Jest globals (describe, it, beforeEach, etc.)
  {
    files: [
      '**/*.test.{js,jsx,ts,tsx}',
      '**/__tests__/**/*.{js,jsx,ts,tsx}',
    ],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },

  // Storybook story files - default rules
  ...storybook.configs['flat/recommended'],

  // Storybook story files - custom rule overrides
  {
    files: [
      '**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)',
    ],
    rules: {
      'storybook/csf-component': 'error',
      'storybook/default-exports': 'off',
    },
  },

  // Storybook config files (.storybook directory)
  {
    files: [
      '.storybook/**/*.{ts,tsx,js,jsx,mjs,cjs}',
    ],
    rules: {
      // Disable import restrictions for Storybook config
      'import/no-default-export': 'off',
    },
  },
])

export default eslintConfig
