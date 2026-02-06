import '@testing-library/jest-dom'

import failOnConsole from 'jest-fail-on-console'

import { mockHistory } from './custom-render'
import server from './msw/server'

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
  // reset history
  mockHistory.location.pathname = '/'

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
