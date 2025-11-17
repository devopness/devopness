/**
 * Polyfills for Web Streams APIs in Jest + JSDOM test environment
 *
 * @context MSW 2.x uses modern streaming APIs (ReadableStream, WritableStream)
 * that are not natively available in Jest's jsdom environment.
 *
 * @problem Without these polyfills, tests fail with errors like:
 * "ReferenceError: WritableStream is not defined" when importing MSW.
 *
 * @solution This file injects Node.js implementations of these APIs into Jest's
 * global context, allowing MSW to work correctly in tests.
 *
 * @important
 * - Must be loaded via `setupFiles` (not `setupFilesAfterEnv`) in jest.config.js
 * - Must use `require()` (not `import`) to ensure synchronous execution
 * - This is a known Jest + jsdom limitation; we might want to migrate to Vitest if
 *   we want to avoid this complexity, as it has native support for these APIs.
 *
 * @see https://mswjs.io/docs/migrations/1.x-to-2.x#requestresponsetextencoder-is-not-defined-jest
 * @see https://github.com/mswjs/msw/discussions/1934
 */

const { ReadableStream, WritableStream } = require('node:stream/web')

Object.defineProperties(globalThis, {
  ReadableStream: { value: ReadableStream },
  WritableStream: { value: WritableStream },
})
