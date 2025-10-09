import { http, HttpResponse } from 'msw'
import path from 'path'

import { permissionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_PERMISSIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getPermissionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_PERMISSIONS),
  () =>
    HttpResponse.json(permissionsStaticMock, {
      status: 200,
    })
)

export { getPermissionsStatic }
