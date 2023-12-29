import { rest } from 'msw'
import path from 'path'

import { networkRuleOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

export const getNetworkRuleOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS),
  (req, res, ctx) =>
    res(ctx.status(200), ctx.json(networkRuleOptionsStaticMock))
)
