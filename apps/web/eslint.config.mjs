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

      // TO DO: remove those rules, one at a time, and fix warnings and errors in all files.
      // Goal is to just use prettier/eslint defaults and reduce the amount of rules we need to maintain.
      'no-console': 'warn', // Warning for console.log
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      'no-use-before-define': [
        0,
      ],
      'react/jsx-filename-extension': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/no-unused-prop-types': 'off',
      'react/require-default-props': 'off',
      'react/no-unescaped-entities': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-unnecessary-type-constraint': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-unsafe-function-type': 'off',
      '@next/next/no-img-element': 'off',
      '@next/next/no-page-custom-font': 'off',
      'import/no-default-export': 'off',
      'import/exports-last': 'off',
      'import/group-exports': 'off',
      'import/named': 'off',
      'import/no-duplicates': 'off',
      'no-restricted-imports': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/rules-of-hooks': 'off',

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
    rules: {
      // TO DO: remove those rules, one at a time, and fix warnings and errors in all files.
      // Goal is to just use prettier/eslint defaults and reduce the amount of rules we need to maintain.
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-namespace': 'off',
    },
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

  // Storybook story files only (not config files)
  {
    files: [
      '**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)',
    ],
    plugins: {
      storybook: storybook,
    },
    rules: {
      ...storybook.configs['flat/recommended'],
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
