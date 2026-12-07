import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { permissionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_PERMISSIONS } from './utils'

const getPermissionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_PERMISSIONS),
  () =>
    HttpResponse.json(permissionsStaticMock, {
      status: 200,
    })
)

export { getPermissionsStatic }
