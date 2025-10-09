import { http, HttpResponse } from 'msw'

import { subnetCreateMock } from './responseMocks'
import { BASE_URL } from 'src/services/devopness/api'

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
