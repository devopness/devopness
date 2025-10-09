import { http, HttpResponse } from 'msw'

import {
  serverResponseMock,
  serverResponseAWSMock,
  serverResponseDigitaloceanMock,
  serverResponseGcpMock,
  serverResponseSelfHostedMock,
} from './responseMocks'

const getEnvironmentById = http.get(
  `${process.env.DEVOPNESS_URL_API}/servers/:serverId`,
  ({ params }) => {
    switch (params.serverId) {
      case '1':
        return HttpResponse.json(serverResponseMock, {
          status: 200,
        })

      case '2':
        return HttpResponse.json(serverResponseAWSMock, {
          status: 200,
        })

      case '3':
        return HttpResponse.json(serverResponseSelfHostedMock, {
          status: 200,
        })

      case '4':
        return HttpResponse.json(serverResponseGcpMock, {
          status: 200,
        })

      case '5':
        return HttpResponse.json(serverResponseDigitaloceanMock, {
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
const deleteServerById = http.delete(
  `${process.env.DEVOPNESS_URL_API}/servers/:serverId`,
  ({ params }) => {
    if (
      [
        1,
        2,
        3,
        4,
        5,
      ].some((id) => id === Number(params.serverId))
    )
      return HttpResponse.json(null, {
        status: 204,
        headers: {
          'X-Devopness-Action-Id': '1',
        },
      })

    return HttpResponse.json(
      {},
      {
        status: 404,
      }
    )
  }
)

export { deleteServerById, getEnvironmentById }
