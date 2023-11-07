import { SdkModels } from '@devopness/sdk-js'
import { rest } from 'msw'

import { childLinkedResourceMock } from './responseMocks'

export const getChildResourceLinkByResourceType = rest.get(
  `${process.env.DEVOPNESS_URL_API}/resource-links/:resourceType/:resourceId/child`,
  (req, res, ctx) => {
    switch (req.params.resourceType) {
      case SdkModels.ResourceType.Server:
        return res(ctx.status(200), ctx.json(childLinkedResourceMock))

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
