import { SdkModels } from '@devopness/sdk-js'
import { rest } from 'msw'

import {
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
  cloudProviderServiceOptionsAWSResponseMock,
} from './responseMock'

export const getCloudProviderServiceOptionsStatic = rest.get(
  `${process.env.DEVOPNESS_URL_API}/static/cloud-provider-service-options/:cloudProviderServiceCode`,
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
