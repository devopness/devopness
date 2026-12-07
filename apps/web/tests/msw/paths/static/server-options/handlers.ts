import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { serverOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVER_OPTIONS } from './utils'

const getServerOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_SERVER_OPTIONS),
  () =>
    HttpResponse.json(serverOptionsStaticMock, {
      status: 200,
    })
)

export { getServerOptionsStatic }
