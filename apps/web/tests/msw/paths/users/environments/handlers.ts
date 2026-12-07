import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { userEnvironmentMock } from './responseMocks'
import { BASE_ENDPOINT_GET_USER_ENVIRONMENT } from './utilts'

export const getUserEnvironmentsByUserId = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_USER_ENVIRONMENT),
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
