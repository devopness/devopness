import path from 'path'
import { faker } from '@faker-js/faker'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { BASE_URL } from 'src/services/devopness/api'
import { serverOptionsStaticMock } from 'tests-utils/msw/static/server-options/responseMock'
import { BASE_ENDPOINT_GET_SERVER_OPTIONS } from 'tests-utils/msw/static/server-options/utils'
import server from 'tests-utils/server'
import { requestSpy } from 'tests/setupTests'

import { useStaticServer } from '.'

describe('useStaticServer', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticServer(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.data).toStrictEqual(serverOptionsStaticMock)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()

    expect(requestSpy).toHaveBeenCalledTimes(1)
  })

  it('should return error correctly', async () => {
    server.resetHandlers(
      http.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_SERVER_OPTIONS),
        () =>
          new HttpResponse('Internal Server Error', {
            status: 500,
          })
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result } = renderHook(() =>
      useStaticServer(true, someKeyToForceReFetch)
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

  it('should not fetch data if shouldFetch is false', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticServer(false, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()

    expect(requestSpy).not.toHaveBeenCalled()
  })
})
