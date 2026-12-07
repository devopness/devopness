import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { cronJobOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_CRONJOB_OPTIONS } from './utils'

const getCronJobOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_CRONJOB_OPTIONS),
  () =>
    HttpResponse.json(cronJobOptionsStaticMock, {
      status: 200,
    })
)

export { getCronJobOptionsStatic }
