import path from 'path'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import { resourceTypesOptionsStaticMock } from './responseMock'
import { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS } from './utils'

const getResourceTypesOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
  () =>
    HttpResponse.json(resourceTypesOptionsStaticMock, {
      status: 200,
    })
)

export { getResourceTypesOptionsStatic }
