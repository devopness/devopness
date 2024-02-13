import { rest } from 'msw'
import path from 'path'

import { permissionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_PERMISSIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getPermissionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_PERMISSIONS),
  (req, res, ctx) => res(ctx.status(200), ctx.json(permissionsStaticMock))
)

export { getPermissionsStatic }
