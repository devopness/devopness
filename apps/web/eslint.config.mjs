import typescript from '@typescript-eslint/eslint-plugin'
import typescriptParser from '@typescript-eslint/parser'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import preferArrow from 'eslint-plugin-prefer-arrow'
import importPlugin from 'eslint-plugin-import'
import importHelpers from 'eslint-plugin-import-helpers'
import storybook from 'eslint-plugin-storybook'
import prettier from 'eslint-config-prettier'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: [
      'node_modules/',
      'public/',
      'coverage/',
      '*.styled.ts',
      'package.json',
      'yarn.lock',
      'config/',
    ],
  },

  prettier,

  {
    files: [
      '**/*.{ts,tsx}',
    ],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parser: typescriptParser,
      globals: globals.browser,
      parserOptions: {
        project: [
          './tsconfig.json',
        ],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      '@typescript-eslint': typescript,
      react: react,
      'react-hooks': reactHooks,
      'prefer-arrow': preferArrow,
      import: importPlugin,
      'import-helpers': importHelpers,
    },
    rules: {
      'object-curly-newline': [
        'warn',
        {
          ObjectExpression: { multiline: true, minProperties: 1 },
        },
      ],
      'no-restricted-imports': [
        'warn',
        {
          paths: [
            {
              name: 'src/components/Forms',
              importNames: [
                'Label',
              ],
              message: 'Please use @devopness/ui-react instead.',
            },
          ],
          patterns: [
            {
              group: [
                'src/components/Button',
                'src/components/Tooltip',
                'src/components/Pagination',
                'src/components/ErrorMessage',
                'src/components/Dropdown',
                'src/components/Skeleton',
              ],
              message: 'Please use @devopness/ui-react instead.',
            },
          ],
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'warn',
      'arrow-spacing': 'warn',
      'arrow-body-style': 'warn',
      'prefer-arrow-callback': [
        'warn',
        {
          allowNamedFunctions: true,
        },
      ],
      'prefer-arrow/prefer-arrow-functions': [
        'warn',
        {
          disallowPrototype: true,
          singleReturnOnly: false,
          classPropertiesAllowed: false,
          allowStandaloneDeclarations: true,
        },
      ],
      'array-element-newline': 'error',
      'react/function-component-definition': [
        'warn',
        {
          namedComponents: 'function-declaration',
          unnamedComponents: 'arrow-function',
        },
      ],
      'import/exports-last': 'warn',
      'import/group-exports': 'warn',
      'import/no-default-export': 'warn',
      'import/named': 'warn',
      'import/no-duplicates': 'warn',
      'import/consistent-type-specifier-style': [
        'warn',
        'prefer-top-level',
      ],
      'react/prop-types': 'off',
      'space-before-function-paren': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          ignoreRestSiblings: true,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'ts-styled-plugin': 'off',
      'jsx-quotes': 'off',
      'comma-dangle': 'off',
      '@typescript-eslint/comma-dangle': 'off',
      camelcase: 'off',
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      'react/react-in-jsx-scope': 'off',
      'no-console': [
        'warn',
        {
          allow: [
            'warn',
            'error',
          ],
        },
      ],
      'react-hooks/rules-of-hooks': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'import/first': 'warn',
      'import-helpers/order-imports': [
        'warn',
        {
          newlinesBetween: 'always',
          groups: [
            '/^react/',
            'module',
            [
              '/^src/',
              'parent',
              'sibling',
              'index',
            ],
          ],
          alphabetize: {
            order: 'asc',
            ignoreCase: true,
          },
        },
      ],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  {
    files: [
      '**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)',
      '.storybook/*.{ts,tsx,js,jsx,mjs,cjs}',
    ],
    plugins: {
      storybook: storybook,
    },
    rules: {
      ...storybook.configs['flat/recommended'],
      'storybook/csf-component': 'error',
      'storybook/default-exports': 'off',
    },
  }
)
