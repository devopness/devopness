import '@testing-library/jest-dom'

import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { formatTextToSingular } from 'src/helpers/format'
import { buildMockUrl } from 'tests-utils/msw/buildMockUrl'
import { resourceTypesOptionsStaticMock } from 'tests-utils/msw/static/resource-types/responseMock'
import {
  BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS,
  resourceTypesOptions,
} from 'tests-utils/msw/static/resource-types/utils'
import server from 'tests-utils/server'

import { useStaticResourceType } from '.'

describe('useStaticResourceType', () => {
  const resourceTypeTestVariations = resourceTypesOptions.map(
    (resourceType) => {
      const resourceTypeSingular = formatTextToSingular(resourceType)

      return {
        resourceType,
        expectedData: resourceTypesOptionsStaticMock.find(
          (resourceTypeMock) =>
            resourceTypeMock.resource_type === resourceTypeSingular
        ),
      }
    }
  )
  describe.each(resourceTypeTestVariations)(
    'when "resourceType" is "$resourceType"',
    ({ expectedData, resourceType }) => {
      it('should return data correctly', async () => {
        const someKeyToForceReFetch = `static/resource-types-${resourceType}`
        const { result } = renderHook(() =>
          useStaticResourceType(resourceType, true, someKeyToForceReFetch)
        )

        await waitFor(() => {
          expect(result.current.data).toStrictEqual(expectedData)
        })

        // Temporary debug output to inspect the actual resolved payload in CI.
        // Remove after confirming the `credentials` case.
        // eslint-disable-next-line no-console
        console.log('resourceType test payload', {
          resourceType,
          expectedData,
          resultData: result.current.data,
        })

        expect(result.current.data).toStrictEqual(expectedData)
        expect(result.current.isError).toBeFalsy()
      })

      it('should return error correctly', async () => {
        /**
         * `server.use()` prepends only this error response. The global cleanup
         * can then restore the initial success handler without replacing
         * unrelated handlers during this test.
         */
        server.use(
          http.get(
            buildMockUrl(BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
            () =>
              new HttpResponse('Internal Server Error', {
                status: 500,
              })
          )
        )

        // An error-only key prevents cached success data from satisfying this case.
        const cacheKey = `static/resource-types-error-${resourceType}`

        const { result } = renderHook(() =>
          useStaticResourceType(resourceType, true, cacheKey)
        )

        /**
         * Cached data can make `isLoading` false before this request resolves.
         * Waiting for the expected error prevents stale success state from
         * satisfying the assertion.
         */
        await waitFor(() => {
          expect(result.current.isError).toBeTruthy()
        })

        expect(result.current.data).toBeUndefined()
      })

      it('should not fetch data when "fetch" is false', async () => {
        const someKeyToForceReFetch = `static/resource-types-${resourceType}-disabled`
        const { result } = renderHook(() =>
          useStaticResourceType(resourceType, false, someKeyToForceReFetch)
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeFalsy()
      })
    }
  )
})
