import React from 'react'

import '@testing-library/jest-dom'

import failOnConsole from 'jest-fail-on-console'

import server from './msw/server'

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
// Reset any request handlers that we may add during the tests,
// so they don't affect other tests.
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
