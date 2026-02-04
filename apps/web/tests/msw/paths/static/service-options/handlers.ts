import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { serviceOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVICE_OPTIONS } from './utils'

const getServicesOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_SERVICE_OPTIONS),
  () =>
    HttpResponse.json(serviceOptionsStaticMock, {
      status: 200,
    })
)

export { getServicesOptionsStatic }
