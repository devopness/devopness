import { rest } from 'msw'

import { environmentResponseMock } from './responseMocks'

export const getEnvironmentById = rest.get(
  `${process.env.DEVOPNESS_URL_API}/environments/:environmentId`,
  (req, res, ctx) => {
    switch (req.params.environmentId) {
      case '1':
        return res(ctx.status(200), ctx.json(environmentResponseMock))

      case '2':
        return res(
          ctx.status(200),
          ctx.json({
            ...environmentResponseMock,
            current_user_permissions: [],
          })
        )

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
