/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest/presets/js-with-ts-esm',
  setupFilesAfterEnv: [
    '<rootDir>/tests/setupTests.ts',
  ],
  testEnvironment: 'jest-environment-jsdom',

  moduleFileExtensions: [
    'js',
    'jsx',
    'ts',
    'tsx',
  ],
  moduleNameMapper: {
    '^src(.*)$': '<rootDir>/src$1',
    '^tests-utils/custom-render': '<rootDir>/tests/custom-render.tsx',
    '^tests-utils/server': '<rootDir>/tests/msw/server.ts',
    '^tests/setupTests': '<rootDir>/tests/setupTests.ts',
    '^tests-utils/msw(.*)$': '<rootDir>/tests/msw/paths$1',
    '^app(.*)$': '<rootDir>/src/app$1',
    '^assets(.*)$': '<rootDir>/src/assets$1',
  },
  transform: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>config/fileTransformer.ts',
  },

  transformIgnorePatterns: [
    '<rootDir>/node_modules/(?!(cidr-tools|ip-regex|cidr-regex|ip-bigint|is-cidr|react-dnd-html5-backend))',
  ],
  coverageDirectory: 'coverage',

  testMatch: [
    '**/?(*.)+(spec|test).[tj]s?(x)',
  ],

  clearMocks: true,

  maxWorkers: 1,
}
