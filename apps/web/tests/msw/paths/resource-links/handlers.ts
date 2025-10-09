import { SdkModels } from '@devopness/sdk-js'
import { http, HttpResponse } from 'msw'

import { childLinkedResourceMock } from './responseMocks'

export const getChildResourceLinkByResourceType = http.get(
  `${process.env.DEVOPNESS_URL_API}/resource-links/:resourceType/:resourceId/child`,
  ({ params }) => {
    switch (params.resourceType) {
      case SdkModels.ResourceType.Server:
        return HttpResponse.json(childLinkedResourceMock, {
          status: 200,
        })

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
