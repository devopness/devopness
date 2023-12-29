import { rest } from 'msw'
import path from 'path'

import { userEnvironmentMock } from './responseMocks'
import { BASE_ENDPOINT_GET_USER_ENVIRONMENT } from './utilts'
import { BASE_URL } from 'src/services/devopness/api'

export const getUserEnvironmentsByUserId = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_USER_ENVIRONMENT),
  (req, res, ctx) => {
    switch (req.params.userId) {
      case '1':
        return res(ctx.status(200), ctx.json(userEnvironmentMock))

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
