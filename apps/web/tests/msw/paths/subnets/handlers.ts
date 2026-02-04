import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { subnetCreateMock } from './responseMocks'

export const createSubnetHandler = http.post(
  `${BASE_URL}/networks/:networkId/subnets`,
  () =>
    HttpResponse.json(
      {
        ...subnetCreateMock,
      },
      {
        status: 201,
      }
    )
)
