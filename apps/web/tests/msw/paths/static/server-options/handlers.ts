import { http, HttpResponse } from 'msw'
import path from 'path'

import { serverOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_SERVER_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getServerOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_SERVER_OPTIONS),
  () =>
    HttpResponse.json(serverOptionsStaticMock, {
      status: 200,
    })
)

export { getServerOptionsStatic }
