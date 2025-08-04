import { renderHook } from '@testing-library/react-hooks'
import { rest } from 'msw'
import { userEnvironmentMock } from 'tests-utils/msw/users/environments/responseMocks'
import { BASE_ENDPOINT_GET_USER_ENVIRONMENT } from 'tests-utils/msw/users/environments/utilts'
import server from 'tests-utils/server'
import { BASE_URL } from 'src/services/devopness/api'

import { useUserEnvironments } from './userEnvironments'
import path from 'path'

describe('useUserEnvironment', () => {
  it('should return data correctly', async () => {
    // To ensure test isolation and reliability, a specific mock handler is defined for this test.
    // This approach prevents contamination from other test cases, guaranteeing that the API call
    // receives the expected successful response.
    server.use(
      rest.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_USER_ENVIRONMENT),
        (_, res, ctx) => {
          return res(ctx.json(userEnvironmentMock))
        }
      )
    )

    const requestParams = { userId: '1', page: 1, perPage: 10 }
    const { result, waitForNextUpdate } = renderHook(() =>
      useUserEnvironments(requestParams)
    )

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data?.length).toBe(0)

    await waitForNextUpdate()

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(false)
    expect(result.current.data).toStrictEqual(userEnvironmentMock)
  })

  it('should return error correctly', async () => {
    // To ensure test isolation and reliability, a specific mock handler is defined for this test.
    // This approach prevents contamination from other test cases, guaranteeing that the API call
    // receives the expected successful response.
    server.use(
      rest.get(
        path.join(BASE_URL, BASE_ENDPOINT_GET_USER_ENVIRONMENT),
        (_, res, ctx) => {
          return res(ctx.status(500), ctx.text('Internal Server Error'))
        }
      )
    )

    const requestParams = { userId: '2', page: 1, perPage: 10 }
    const { result, waitForNextUpdate } = renderHook(() =>
      useUserEnvironments(requestParams)
    )

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data?.length).toBe(0)

    await waitForNextUpdate()

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(true)
    expect(result.current.data?.length).toBe(0)
  })
})
