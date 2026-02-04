import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { applicationOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_APPLICATION_OPTIONS } from './utils'

const getApplicationOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_APPLICATION_OPTIONS),
  () =>
    HttpResponse.json(applicationOptionsStaticMock, {
      status: 200,
    })
)

export { getApplicationOptionsStatic }
