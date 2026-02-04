import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { networkRuleOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS } from './utils'

export const getNetworkRuleOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS),
  () =>
    HttpResponse.json(networkRuleOptionsStaticMock, {
      status: 200,
    })
)
