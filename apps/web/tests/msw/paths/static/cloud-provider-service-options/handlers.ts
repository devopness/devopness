import path from 'path'
import { SdkModels } from '@devopness/sdk-js'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'

import {
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
  cloudProviderServiceCodeSelfHostedCustomResponseMock,
  cloudProviderServiceOptionsAWSResponseMock,
} from './responseMock'
import { BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS } from './utils'

export const getCloudProviderServiceOptionsStatic = http.get(
  path.join(BASE_URL, BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS),
  ({ params }) => {
    switch (params.cloudProviderServiceCode) {
      case SdkModels.CloudProviderServiceCode.AwsEc2:
        return HttpResponse.json(cloudProviderServiceOptionsAWSResponseMock, {
          status: 200,
        })

      case SdkModels.CloudProviderServiceCode.GcpGce:
        return HttpResponse.json(cloudProviderServiceCodeGCPResponseMock, {
          status: 200,
        })

      case SdkModels.CloudProviderServiceCode.DigitaloceanDroplet:
        return HttpResponse.json(
          cloudProviderServiceCodeDigitalOceanResponseMock,
          {
            status: 200,
          }
        )

      case SdkModels.CloudProviderServiceCode.SelfHostedCustom:
        return HttpResponse.json(
          cloudProviderServiceCodeSelfHostedCustomResponseMock,
          {
            status: 200,
          }
        )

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
