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

// @ts-ignore - Ignored because if don't pass in the condition, it will return a function to do nothing
global.describe.if = (condition: boolean) => (condition ? describe : () => {})
// @ts-ignore - Ignored because if don't pass in the condition, it will return a function to do nothing
global.it.if = (condition: boolean) => (condition ? it : () => {})

// override jest types
declare global {
  namespace jest {
    interface It {
      if: (condition: boolean) => It
    }
    interface Describe {
      if: (condition: boolean) => Describe
    }
  }
}

export { server, requestSpy }
