import { http, HttpResponse } from 'msw'
import path from 'path'

import { userEnvironmentMock } from './responseMocks'
import { BASE_ENDPOINT_GET_USER_ENVIRONMENT } from './utilts'
import { BASE_URL } from 'src/services/devopness/api'

export const getUserEnvironmentsByUserId = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_USER_ENVIRONMENT),
  ({ params }) => {
    switch (params.userId) {
      case '1':
        return HttpResponse.json(userEnvironmentMock, {
          status: 200,
        })

      default:
        return HttpResponse.json(
          {},
          {
            status: 404,
          }
        )
    }
  }
)
