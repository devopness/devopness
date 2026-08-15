import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { applicationOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_APPLICATION_OPTIONS } from './utils'

const getApplicationOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_APPLICATION_OPTIONS),
  () =>
    HttpResponse.json(applicationOptionsStaticMock, {
      status: 200,
    })
)

export { getApplicationOptionsStatic }
