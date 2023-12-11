import { rest } from 'msw'
import path from 'path'

import { serverOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVER_OPTIONS, BASE_URL } from './utils'

const getServerOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_SERVER_OPTIONS),
  (req, res, ctx) => res(ctx.status(200), ctx.json(serverOptionsStaticMock))
)

export { getServerOptionsStatic }
