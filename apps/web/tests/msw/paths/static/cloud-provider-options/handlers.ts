import { rest } from 'msw'
import path from 'path'

import { cloudProviderOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_CLOUD_PROVIDER_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getApplicationOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_CLOUD_PROVIDER_OPTIONS),
  (req, res, ctx) =>
    res(ctx.status(200), ctx.json(cloudProviderOptionsStaticMock))
)

export { getApplicationOptionsStatic }
