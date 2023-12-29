import { rest } from 'msw'
import path from 'path'

import { cronJobOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_CRONJOB_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getCronJobOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_CRONJOB_OPTIONS),
  (req, res, ctx) => res(ctx.status(200), ctx.json(cronJobOptionsStaticMock))
)

export { getCronJobOptionsStatic }
