import { rest } from 'msw'
import path from 'path'

import { resourceTypesOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getResourceTypesOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
  (req, res, ctx) =>
    res(ctx.status(200), ctx.json(resourceTypesOptionsStaticMock))
)

export { getResourceTypesOptionsStatic }
