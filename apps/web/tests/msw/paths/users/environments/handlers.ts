import { rest } from 'msw'

import { userEnvironmentMock } from './responseMocks'

export const getUserEnvironmentsByUserId = rest.get(
  `${process.env.DEVOPNESS_URL_API}/users/:userId/environments`,
  (req, res, ctx) => {
    switch (req.params.userId) {
      case '1':
        return res(ctx.status(200), ctx.json(userEnvironmentMock))

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
