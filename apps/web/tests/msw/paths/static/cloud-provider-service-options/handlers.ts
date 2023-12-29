import { SdkModels } from '@devopness/sdk-js'
import { rest } from 'msw'
import path from 'path'

import {
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
  cloudProviderServiceOptionsAWSResponseMock,
} from './responseMock'
import { BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS } from './utils'
import { BASE_URL } from 'src/services/devopness/api'

export const getCloudProviderServiceOptionsStatic = rest.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS),
  (req, res, ctx) => {
    switch (req.params.cloudProviderServiceCode) {
      case SdkModels.CloudProviderServiceCode.AwsEc2:
        return res(
          ctx.status(200),
          ctx.json(cloudProviderServiceOptionsAWSResponseMock)
        )

      case SdkModels.CloudProviderServiceCode.GcpGce:
        return res(
          ctx.status(200),
          ctx.json(cloudProviderServiceCodeGCPResponseMock)
        )

      case SdkModels.CloudProviderServiceCode.DigitaloceanDroplet:
        return res(
          ctx.status(200),
          ctx.json(cloudProviderServiceCodeDigitalOceanResponseMock)
        )

      case SdkModels.CloudProviderServiceCode.SelfHostedCustom:
        return res(
          ctx.status(200),
          ctx.json(cloudProviderServiceCodeDigitalOceanResponseMock)
        )

      default:
        return res(ctx.status(404), ctx.json({}))
    }
  }
)
