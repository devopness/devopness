import { rest } from 'msw'
import path from 'path'

import { serviceOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVICE_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getServicesOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_SERVICE_OPTIONS),
  (req, res, ctx) => res(ctx.status(200), ctx.json(serviceOptionsStaticMock))
)

export { getServicesOptionsStatic }
