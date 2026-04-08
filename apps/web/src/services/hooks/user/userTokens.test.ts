import '@testing-library/jest-dom'

import type { SdkExceptions } from '@devopness/sdk-js'
import { renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import { useUserTokens } from './userTokens'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

const mockTokens = [
  {
    id: 'token-1',
    name: 'Token 1',
  },
  {
    id: 'token-2',
    name: 'Token 2',
  },
]

describe('useUserTokens', () => {
  it('should be able to return a list of user personal access tokens', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockTokens,
        pageCount: 1,
      },
    })

    const { result } = renderHook(() => useUserTokens({}), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toEqual(mockTokens)
    expect(result.current.pageCount).toBe(1)
  })

  it('should be able to return an error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Tokens not found',
        status: 404,
      } as SdkExceptions.ErrorResponseData,
      data: undefined,
    })

    const { result } = renderHook(() => useUserTokens({}), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error).toEqual({
      message: 'Tokens not found',
      status: 404,
    })
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toEqual([])
    expect(result.current.pageCount).toBe(0)
  })

  it('should be able to return isLoading as true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result } = renderHook(() => useUserTokens({}), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toEqual([])
    expect(result.current.pageCount).toBe(0)
  })

  it('should handle pagination parameters correctly', () => {
    const page = 2
    const perPage = 15

    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockTokens,
        pageCount: 3,
      },
    })

    renderHook(
      () =>
        useUserTokens({
          page,
          perPage,
        }),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(useSWRMock).toHaveBeenCalledWith(
      [
        page,
        perPage,
        `profile/tokens?page=${page}&perPage=${perPage}`,
      ],
      expect.any(Function),
      expect.any(Object)
    )
  })
})
