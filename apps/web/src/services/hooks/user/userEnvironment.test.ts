import { renderHook } from '@testing-library/react-hooks'
import { userEnvironmentMock } from 'tests-utils/msw/users/environments/responseMocks'

import { useUserEnvironment } from './userEnvironment'

describe('useUserEnvironment', () => {
  it('should return data correctly', async () => {
    const requestParams = { userId: 1 }
    const queryParams = { page: 1, perPage: 10 }

    const { result, waitForNextUpdate } = renderHook(() =>
      useUserEnvironment(requestParams, queryParams)
    )

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data).toBeUndefined()

    await waitForNextUpdate()

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(false)
    expect(result.current.data?.data).toStrictEqual(userEnvironmentMock)
  })

  it('should return error correctly', async () => {
    const requestParams = { userId: 2 }
    const queryParams = { page: 1, perPage: 10 }

    const { result, waitForNextUpdate } = renderHook(() =>
      useUserEnvironment(requestParams, queryParams)
    )

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data).toBeUndefined()

    await waitForNextUpdate()

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(true)
    expect(result.current.data).toBeUndefined()
  })
})
