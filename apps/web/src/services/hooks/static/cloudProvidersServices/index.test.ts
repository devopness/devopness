import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'
import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import path from 'path'
import {
  cloudProviderServiceOptionsAWSResponseMock,
  cloudProviderServiceCodeDigitalOceanResponseMock,
  cloudProviderServiceCodeGCPResponseMock,
} from 'tests-utils/msw/static/cloud-provider-service-options/responseMock'
import { BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS } from 'tests-utils/msw/static/cloud-provider-service-options/utils'
import server from 'tests-utils/server'

import { useStaticCloudProviderServices } from '.'
import { BASE_URL } from 'src/services/devopness/api'

describe('useStaticCloudProvidersServices', () => {
  // TODO: create a type that get dynamically the type of the response mocks without the need to declare it manually
  type Data =
    | typeof cloudProviderServiceOptionsAWSResponseMock
    | typeof cloudProviderServiceCodeGCPResponseMock
    | typeof cloudProviderServiceCodeDigitalOceanResponseMock
  type CloudProviderServiceCodeTestVariations = {
    cloudProviderServiceCode: SdkModels.CloudProviderServiceCode
    expectedData: Data
  }

  const cloudProviderServiceCodeTestVariations: CloudProviderServiceCodeTestVariations[] =
    [
      {
        cloudProviderServiceCode: SdkModels.CloudProviderServiceCode.AwsEc2,
        expectedData: cloudProviderServiceOptionsAWSResponseMock,
      },
      {
        cloudProviderServiceCode: SdkModels.CloudProviderServiceCode.GcpGce,
        expectedData: cloudProviderServiceCodeGCPResponseMock,
      },
      {
        cloudProviderServiceCode:
          SdkModels.CloudProviderServiceCode.DigitaloceanDroplet,
        expectedData: cloudProviderServiceCodeDigitalOceanResponseMock,
      },
    ]

  describe.each(cloudProviderServiceCodeTestVariations)(
    'when "cloudProviderServiceCode" is "$cloudProviderServiceCode"',
    ({ cloudProviderServiceCode, expectedData }) => {
      it('should return data correctly', async () => {
        // To ensure test isolation and reliability, a specific mock handler is defined for this test.
        // This approach prevents contamination from other test cases, guaranteeing that the API call
        // receives the expected successful response.
        server.use(
          rest.get(
            path.join(
              BASE_URL,
              BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS
            ),
            (_, res, ctx) => {
              return res(ctx.json(expectedData))
            }
          )
        )

        const someKeyToForceReFetch = faker.word.words()
        const { result, waitForNextUpdate } = renderHook(() => {
          return useStaticCloudProviderServices(
            cloudProviderServiceCode,
            someKeyToForceReFetch
          )
        })

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeTruthy()
        expect(result.current.isError).toBeFalsy()

        await waitForNextUpdate()

        expect(result.current.data?.data).toStrictEqual(expectedData)
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeFalsy()
      })

      // TODO: write test for this test case
      it.skip('should return regionAsFormOptions correctly', async () => {})

      it('should return error correctly', async () => {
        server.resetHandlers(
          rest.get(
            path.join(
              BASE_URL,
              BASE_ENDPOINT_GET_CLOUD_PROVIDER_SERVICE_OPTIONS
            ),
            (_, res, ctx) =>
              res(ctx.status(500), ctx.text('Internal Server Error'))
          )
        )

        const someKeyToForceReFetch = faker.word.words()
        const { result, waitForNextUpdate } = renderHook(() =>
          useStaticCloudProviderServices(
            cloudProviderServiceCode,
            someKeyToForceReFetch
          )
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeTruthy()
        expect(result.current.isError).toBeFalsy()

        await waitForNextUpdate()

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeTruthy()
      })

      it('should not fetch data if "cloudProviderServiceCode" is not provided', async () => {
        const someKeyToForceReFetch = faker.word.words()
        const { result } = renderHook(() =>
          useStaticCloudProviderServices(undefined, someKeyToForceReFetch)
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeFalsy()
      })
    }
  )
})
