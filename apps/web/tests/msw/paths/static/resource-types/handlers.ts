import { http, HttpResponse } from 'msw'
import path from 'path'

import { resourceTypesOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

const getResourceTypesOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
  () =>
    HttpResponse.json(resourceTypesOptionsStaticMock, {
      status: 200,
    })
)

export { getResourceTypesOptionsStatic }
