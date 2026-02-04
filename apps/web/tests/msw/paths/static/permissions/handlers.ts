import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { permissionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_PERMISSIONS } from './utils'

const getPermissionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_PERMISSIONS),
  () =>
    HttpResponse.json(permissionsStaticMock, {
      status: 200,
    })
)

export { getPermissionsStatic }
