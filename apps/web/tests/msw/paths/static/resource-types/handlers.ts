import { http, HttpResponse } from 'msw'

import { buildMockUrl } from '../../buildMockUrl'

import { resourceTypesOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS } from './utils'

const getResourceTypesOptionsStatic = http.get(
  buildMockUrl(BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
  () =>
    HttpResponse.json(resourceTypesOptionsStaticMock, {
      status: 200,
    })
)

export { getResourceTypesOptionsStatic }
