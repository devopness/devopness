import { rest } from 'msw'

import { networkRuleOptionsStaticMock } from './responseMock'

export const getNetworkRuleOptionsStatic = rest.get(
  `${process.env.DEVOPNESS_URL_API}/static/network-rule-options`,
  (req, res, ctx) =>
    res(ctx.status(200), ctx.json(networkRuleOptionsStaticMock))
)
