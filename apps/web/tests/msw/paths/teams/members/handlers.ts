import { http, HttpResponse } from 'msw'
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
export const getTeamMemberById = http.get(
  getTeamMemberByIdEndpoint,
  ({ params }) => {
    switch (params.userId) {
      case '1':
        return HttpResponse.json(
          {
            ...teamMemberResponseMock,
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
