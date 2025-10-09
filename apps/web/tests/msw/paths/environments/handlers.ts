import { http, HttpResponse } from 'msw'

import { environmentResponseMock } from './responseMocks'

export const getEnvironmentById = http.get(
  `${process.env.DEVOPNESS_URL_API}/environments/:environmentId`,
  ({ params }) => {
    switch (params.environmentId) {
      case '1':
        return HttpResponse.json(environmentResponseMock, {
          status: 200,
        })

      case '2':
        return HttpResponse.json(
          {
            ...environmentResponseMock,
            current_user_permissions: [],
          },
          {
            status: 200,
          }
        )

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
