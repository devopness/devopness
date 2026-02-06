import { renderHook, waitFor } from '@testing-library/react'
import { userEnvironmentMock } from 'tests-utils/msw/users/environments/responseMocks'

import { useUserEnvironments } from './userEnvironments'

describe('useUserEnvironment', () => {
  it('should return data correctly', async () => {
    const requestParams = {
      userId: '1',
      page: 1,
      perPage: 10,
    }

    const { result } = renderHook(() => useUserEnvironments(requestParams))

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data.length).toBe(0)

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(false)
    expect(result.current.data).toStrictEqual(userEnvironmentMock)
  })

  it('should return error correctly', async () => {
    const requestParams = {
      userId: '2',
      page: 1,
      perPage: 10,
    }

    const { result } = renderHook(() => useUserEnvironments(requestParams))

    expect(result.current.isLoading).toBe(true)
    expect(result.current.isValidating).toBe(true)
    expect(result.current.isError).toBe(false)
    expect(result.current.data.length).toBe(0)

    await waitFor(() => {
      expect(result.current.isLoading).toBeFalsy()
    })

    expect(result.current.isLoading).toBe(false)
    expect(result.current.isValidating).toBe(false)
    expect(result.current.isError).toBe(true)
    expect(result.current.data.length).toBe(0)
  })
})
