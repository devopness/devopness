import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { pipelineResponseMock } from './responseMocks'
import { BASE_ENDPOINT_GET_PIPELINE } from './utils'

const getPipelineByIdEndpoint = path.join(
  BASE_URL,
  BASE_ENDPOINT_GET_PIPELINE,
  ':pipelineId'
)
const getPipelineById = http.get(getPipelineByIdEndpoint, ({ params }) => {
  switch (params.pipelineId) {
    case '1':
      return HttpResponse.json(
        {
          ...pipelineResponseMock,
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
})

export { getPipelineById }
