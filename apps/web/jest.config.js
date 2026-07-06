/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  setupFiles: [
    '<rootDir>/jest.polyfills.js',
  ],

  setupFilesAfterEnv: [
    '<rootDir>/tests/setupTests.ts',
  ],
  testEnvironment: 'jest-fixed-jsdom',

  moduleFileExtensions: [
    'js',
    'jsx',
    'ts',
    'tsx',
    'mjs', // MSW 2.x and its dependencies (like `rettime`) use ESM-only `.mjs` files
    'mts',
  ],

  // TODO: refactor this to get paths from tsconfig.json, so we don't have to maintain them in two places
  // See: https://kulshekhar.github.io/ts-jest/docs/getting-started/paths-mapping
  // Task: https://devopness.atlassian.net/browse/DVN-13299
  moduleNameMapper: {
    '^src(.*)$': '<rootDir>/src$1',
    '^tests-utils/custom-render': '<rootDir>/tests/custom-render.tsx',
    '^tests-utils/server': '<rootDir>/tests/msw/server.ts',
    '^tests/setupTests': '<rootDir>/tests/setupTests.ts',
    '^tests-utils/msw(.*)$': '<rootDir>/tests/msw/paths$1',
    '^app(.*)$': '<rootDir>/src/app$1',
    '^assets(.*)$': '<rootDir>/src/assets$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@assets/(.*)$': '<rootDir>/src/assets/$1',
    '^@hooks/static': '<rootDir>/src/services/hooks/static/index.ts',
    /**
     * WORKAROUND: MSW 2.13.0+ introduced `rettime` which is an ESM-only package.
     * Jest in CJS mode struggles to transform `.mjs` files in `node_modules`.
     * Mapping to its TypeScript source allows `ts-jest` to handle it correctly.
     *
     * TODO: [FUTURE IMPROVEMENT]: Evaluate a possible migration to Vitest to avoid complex ESM/CJS interop hacks and ts-jest issues.
     */
    '^rettime$': '<rootDir>/node_modules/rettime/src/index.ts',
  },
  transform: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>config/fileTransformer.ts',
    // Support transforming both standard TS/JS and ESM-only modules (`.mjs`)
    '\\.[jt]sx?$|\\.m[jt]s$': [
      '<rootDir>/tests/importMetaTransformer.js',
      {},
    ],
  },

  /**
   * TODO: Update TypeScript to ^5.6 after this issue is resolved [ts-jest#4561](https://github.com/kulshekhar/ts-jest/issues/4561)
   *
   * On TypeScript 5.6.3, ts-jest fails to transform modules, and causes errors
   */
  transformIgnorePatterns: [
    /**
     * We must NOT ignore (i.e., we MUST transform) these packages because:
     * - They are ESM-only and need to be converted to CJS for Jest.
     * - They use `import.meta` or other modern syntax not natively supported by Jest's default loader.
     */
    'node_modules/(?!(.bun|cidr-tools|ip-regex|cidr-regex|ip-bigint|is-cidr|react-dnd|dnd-core|@react-dnd|react-dnd-html5-backend|@faker-js/faker|msw|@mswjs|@open-draft|rettime|outvariant|strict-event-emitter|until-async))',
  ],
  coverageDirectory: 'coverage',

  testMatch: [
    '**/?(*.)+(spec|test).[tj]s?(x)',
  ],

  clearMocks: true,

  maxWorkers: 1,
  testEnvironmentOptions: {
    /**
     * MSW 2.x uses `exports` in its `package.json` to provide different bundles.
     * This tells Jest to prefer the 'node' environment bundles for compatibility.
     */
    customExportConditions: [
      'node',
      'node-addons',
    ],
  },
}
