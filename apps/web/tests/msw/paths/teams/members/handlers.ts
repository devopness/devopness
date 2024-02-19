import { rest } from 'msw'
import path from 'path'

import { teamMemberResponseMock } from './responseMock'
import { BASE_ENDPOINT_GET_TEAM, BASE_ENDPOINT_GET_TEAM_MEMBER } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getTeamMemberByIdEndpoint = path.join(
  BASE_URL,
  BASE_ENDPOINT_GET_TEAM,
  ':teamId',
  BASE_ENDPOINT_GET_TEAM_MEMBER,
  ':userId'
)
export const getTeamMemberById = rest.get(
  getTeamMemberByIdEndpoint,
  (req, res, ctx) => {
    switch (req.params.userId) {
      case '1':
        return res(
          ctx.status(200),
          ctx.json({
            ...teamMemberResponseMock,
          })
        )

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
