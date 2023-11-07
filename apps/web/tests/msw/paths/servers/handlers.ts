import { rest } from 'msw'

import {
  serverResponseMock,
  serverResponseAWSMock,
  serverResponseDigitaloceanMock,
  serverResponseGcpMock,
  serverResponseSelfHostedMock,
} from './responseMocks'

const getEnvironmentById = rest.get(
  `${process.env.DEVOPNESS_URL_API}/servers/:serverId`,
  (req, res, ctx) => {
    switch (req.params.serverId) {
      case '1':
        return res(ctx.status(200), ctx.json(serverResponseMock))

      case '2':
        return res(ctx.status(200), ctx.json(serverResponseAWSMock))

      case '3':
        return res(ctx.status(200), ctx.json(serverResponseSelfHostedMock))

      case '4':
        return res(ctx.status(200), ctx.json(serverResponseGcpMock))

      case '5':
        return res(ctx.status(200), ctx.json(serverResponseDigitaloceanMock))

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
const deleteServerById = rest.delete(
  `${process.env.DEVOPNESS_URL_API}/servers/:serverId`,
  (req, res, ctx) => {
    if (
      [
        1,
        2,
        3,
        4,
        5,
      ].some((id) => id === Number(req.params.serverId))
    )
      return res(ctx.status(204), ctx.set('X-Devopness-Action-Id', '1'))

    return res(ctx.status(404), ctx.json({}))
  }
)

export { deleteServerById, getEnvironmentById }
