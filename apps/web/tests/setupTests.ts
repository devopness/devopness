import React from 'react'

import '@testing-library/jest-dom'

import failOnConsole from 'jest-fail-on-console'
import { markApiAvailable } from 'src/services/devopness/apiAvailability'
import { mutate } from 'swr'

import server from './msw/server'

// Jest reads `import.meta.env` as `process.env`, so provide the docs URL in
// test runs even when `.env` is missing in the workspace.
process.env.VITE_DEVOPNESS_URL_DOCS ??= 'https://www.devopness.com/docs'

// Mock TanStack Router's useNavigate to avoid "useRouter must be used inside
// a <RouterProvider>" warning in hook tests that indirectly call useNavigate
// (e.g. via useHandleApiMutate). No test files directly import from
// @tanstack/react-router, so this is safe.
jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: () => jest.fn(),
  Link: (props: any) => React.createElement('a', props),
}))

// Fail tests on console.error (including React warnings like act() and findDOMNode)
failOnConsole({
  shouldFailOnWarn: true,
})

const requestSpy = jest.fn()

server.events.on('request:start', requestSpy)

// Establish API mocking before all tests.
beforeAll(() => server.listen())

/**
 * SWR shares its default cache across hook renders. Clear it because cached
 * success data can make a later error test report `isLoading: false` before
 * its mocked error response resolves.
 *
 * Also reset the process-wide API-unavailable flag so an outage test cannot
 * pause SWR for the next file.
 */
beforeEach(() => {
  markApiAvailable()
  mutate(() => true, undefined, { revalidate: false })
})

/**
 * Error tests use `server.use()` so their handlers take precedence without
 * replacing the initial success handlers. Reset them here to keep overrides
 * from leaking into the next test.
 */
afterEach(() => {
  server.resetHandlers()
})
// Clean up after the tests are finished.
afterAll(() => server.close())

// Conditional test helpers
const describeIf = (condition: boolean) =>
  condition ? describe : describe.skip
const itIf = (condition: boolean) => (condition ? it : it.skip)

// Attach to global for backward compatibility
// @ts-expect-error - Adding custom property to global describe/it
global.describe.if = describeIf
// @ts-expect-error - Adding custom property to global describe/it
global.it.if = itIf

// Export for direct usage (preferred over global)
export { describeIf, itIf }

export { server, requestSpy }
