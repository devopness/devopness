import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { networkRuleOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS } from './utils'

export const getNetworkRuleOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_NETWORK_RULE_STATIC_OPTIONS),
  () =>
    HttpResponse.json(networkRuleOptionsStaticMock, {
      status: 200,
    })
)
