import path from 'path'
import { faker } from '@faker-js/faker'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'
import { resourceTypesOptionsStaticMock } from 'tests-utils/msw/static/resource-types/responseMock'
import {
  BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS,
  resourceTypesOptions,
} from 'tests-utils/msw/static/resource-types/utils'
import server from 'tests-utils/server'

import { useStaticResourceType } from '.'

describe('useStaticResourceType', () => {
  const resourceTypeTestVariations = resourceTypesOptions.map(
    (resourceType, index) => ({
      resourceType,
      expectedData: resourceTypesOptionsStaticMock[index],
    })
  )
  describe.each(resourceTypeTestVariations)(
    'when "resourceType" is "$resourceType"',
    ({ expectedData, resourceType }) => {
      it('should return data correctly', async () => {
        const someKeyToForceReFetch = faker.word.words()
        const { result } = renderHook(() =>
          useStaticResourceType(resourceType, true, someKeyToForceReFetch)
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeTruthy()
        expect(result.current.isError).toBeFalsy()

        await waitFor(() => {
          expect(result.current.isLoading).toBeFalsy()
        })

        expect(result.current.data).toStrictEqual(expectedData)
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeFalsy()
      })

      /**
       * TODO: fix this flaky test
       *
       * This test is skipped because sometimes the test fails in CI,
       * not related to code changes
       *
       * @see {@link https://devopness.atlassian.net/browse/DVN-16945 | DVN-16945}
       */
      it.skip('should return error correctly', async () => {
        server.resetHandlers(
          http.get(
            path.join(BASE_URL, BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS),
            () =>
              new HttpResponse('Internal Server Error', {
                status: 500,
              })
          )
        )

        const someKeyToForceReFetch = faker.word.words()

        const { result } = renderHook(() =>
          useStaticResourceType('applications', true, someKeyToForceReFetch)
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeTruthy()
        expect(result.current.isError).toBeFalsy()

        await waitFor(() => {
          expect(result.current.isLoading).toBeFalsy()
        })

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeTruthy()
      })

      it('should not fetch data when "fetch" is false', async () => {
        const someKeyToForceReFetch = faker.word.words()
        const { result } = renderHook(() =>
          useStaticResourceType('applications', false, someKeyToForceReFetch)
        )

        expect(result.current.data).toBeUndefined()
        expect(result.current.isLoading).toBeFalsy()
        expect(result.current.isError).toBeFalsy()
      })
    }
  )
})
