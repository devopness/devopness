import '@testing-library/jest-dom'
import { renderHook } from '@testing-library/react-hooks'
import type { SWRHook } from 'swr'
import useSWR from 'swr'

import { useUserUrls } from './userUrls'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>

describe('User urls', () => {
  it('should be able to return user urls', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          billing_management_url: 'https://devopness.com',
        },
      },
    })

    const { result: userUrls } = renderHook(() => useUserUrls())

    expect(userUrls.current.error).toBeUndefined()
    expect(userUrls.current.isError).toBeFalsy()
    expect(userUrls.current.isLoading).toBeFalsy()
    expect(userUrls?.current?.data?.billing_management_url).toBe(
      'https://devopness.com'
    )
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'User urls not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: userUrls } = renderHook(() => useUserUrls())

    expect(userUrls.current.error.message).toBe('User urls not found')
    expect(userUrls.current.error.status).toBe(404)
    expect(userUrls.current.isError).toBeTruthy()
    expect(userUrls.current.isLoading).toBeFalsy()
    expect(userUrls.current.data).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: userUrls } = renderHook(() => useUserUrls())

    expect(userUrls.current.error).toBeUndefined()
    expect(userUrls.current.isError).toBeFalsy()
    expect(userUrls.current.isLoading).toBeTruthy()
    expect(userUrls.current.data).toBeUndefined()
  })
})
