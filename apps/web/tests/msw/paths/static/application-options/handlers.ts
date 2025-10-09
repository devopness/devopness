import { http, HttpResponse } from 'msw'
import path from 'path'

import { applicationOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_APPLICATION_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getApplicationOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_APPLICATION_OPTIONS),
  () =>
    HttpResponse.json(applicationOptionsStaticMock, {
      status: 200,
    })
)

export { getApplicationOptionsStatic }
