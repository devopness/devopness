import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { cronJobOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_CRONJOB_OPTIONS } from './utils'

const getCronJobOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_CRONJOB_OPTIONS),
  () =>
    HttpResponse.json(cronJobOptionsStaticMock, {
      status: 200,
    })
)

export { getCronJobOptionsStatic }
