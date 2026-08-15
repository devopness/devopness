import { http, HttpResponse } from 'msw'
import type { RequestHandler } from 'msw'
import { setupServer } from 'msw/node'

/**
 * Keep shared mocks in the initial handler set so tests can temporarily
 * override them with `server.use()` and reliably restore them afterward.
 */
import * as serverHandlers from './paths'
import { buildMockUrl } from './paths/buildMockUrl'

const handlers: RequestHandler[] = Array.prototype.concat(
  ...Object.values(serverHandlers).map((path) => Object.values(path))
)

/**
 * Register OPTIONS with `setupServer` because the global `resetHandlers()`
 * must preserve preflight support. Adding it later with `server.use()` would
 * remove it after the first test cleanup.
 */
const optionsHandler = http.options(buildMockUrl(':path*'), () =>
  HttpResponse.text('', { status: 204 })
)

const server = setupServer(...handlers, optionsHandler)

export default server
