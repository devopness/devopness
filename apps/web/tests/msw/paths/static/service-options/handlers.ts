import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { serviceOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVICE_OPTIONS } from './utils'

const getServicesOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_SERVICE_OPTIONS),
  () =>
    HttpResponse.json(serviceOptionsStaticMock, {
      status: 200,
    })
)

export { getServicesOptionsStatic }
