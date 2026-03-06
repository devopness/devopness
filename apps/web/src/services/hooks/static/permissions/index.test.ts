import path from 'path'
import { faker } from '@faker-js/faker'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'
import { permissionsStaticMock } from 'tests-utils/msw/static/permissions/responseMock'
import { BASE_ENDPOINT_GET_PERMISSIONS } from 'tests-utils/msw/static/permissions/utils'
import server from 'tests-utils/server'
import { requestSpy } from 'tests/setupTests'

import { useStaticPermissions } from '.'

describe('useStaticPermissions', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticPermissions({
        cacheKey: someKeyToForceReFetch,
      })
    )

    expect(result.current.data.length).toEqual(0)
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.data).toStrictEqual(permissionsStaticMock)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should return error correctly', async () => {
    server.resetHandlers(
      http.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_PERMISSIONS),
        () =>
          new HttpResponse('Internal Server Error', {
            status: 500,
          })
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result } = renderHook(() =>
      useStaticPermissions({
        cacheKey: someKeyToForceReFetch,
        options: {
          // Disable SWR error retries to prevent `isValidating` (and thus `isLoading`)
          // from being stuck as `true` causing the `waitFor` timeout to fail.
          shouldRetryOnError: false,
        },
      })
    )

    expect(result.current.data.length).toEqual(0)
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.data.length).toEqual(0)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })

  it('should not fetch data if shouldFetch is false', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticPermissions({
        shouldFetch: false,
        cacheKey: someKeyToForceReFetch,
      })
    )

    expect(result.current.data.length).toEqual(0)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()

    expect(requestSpy).not.toHaveBeenCalled()
  })
})
