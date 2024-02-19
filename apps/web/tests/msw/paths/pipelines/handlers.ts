import { rest } from 'msw'
import path from 'path'

import { pipelineResponseMock } from './responseMocks'
import { BASE_ENDPOINT_GET_PIPELINE } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getPipelineByIdEndpoint = path.join(
  BASE_URL,
  BASE_ENDPOINT_GET_PIPELINE,
  ':pipelineId'
)
const getPipelineById = rest.get(getPipelineByIdEndpoint, (req, res, ctx) => {
  switch (req.params.pipelineId) {
    case '1':
      return res(
        ctx.status(200),
        ctx.json({
          ...pipelineResponseMock,
        })
      )

    default:
      return res(ctx.status(404), ctx.json({}))
  }
})

export { getPipelineById }
