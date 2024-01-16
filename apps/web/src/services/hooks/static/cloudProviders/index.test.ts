import { faker } from '@faker-js/faker'
import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import path from 'path'
import { cloudProviderOptionsStaticMock } from 'tests-utils/msw/static/cloud-provider-options/responseMock'
import { BASE_ENDPOINT_GET_CLOUD_PROVIDER_OPTIONS } from 'tests-utils/msw/static/cloud-provider-options/utils'
import server from 'tests-utils/server'
import { requestSpy } from 'tests/setupTests'

import { useStaticCloudProviders } from '.'
import { BASE_URL } from 'src/services/devopness/api'

describe('useStaticCloudProviders', () => {
  it('should return data correctly', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticCloudProviders(true, someKeyToForceReFetch)
    )

    expect(result.current.data?.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data?.data).toStrictEqual(
      cloudProviderOptionsStaticMock
    )
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  // TODO: write test for this test case
  it.skip('should return cloudProvidersAsFormOptions correctly', async () => {})

  it('should return error correctly', async () => {
    server.resetHandlers(
      rest.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_CLOUD_PROVIDER_OPTIONS),
        (_, res, ctx) => res(ctx.status(500), ctx.text('Internal Server Error'))
      )
    )
    const someKeyToForceReFetch = faker.word.words()

    const { result, waitForNextUpdate } = renderHook(() =>
      useStaticCloudProviders(true, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.isError).toBeFalsy()

    await waitForNextUpdate()

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeTruthy()
  })

  it('should not fetch data if shouldFetch is false', async () => {
    const someKeyToForceReFetch = faker.word.words()
    const { result } = renderHook(() =>
      useStaticCloudProviders(false, someKeyToForceReFetch)
    )

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()

    expect(requestSpy).not.toHaveBeenCalled()
  })
})
