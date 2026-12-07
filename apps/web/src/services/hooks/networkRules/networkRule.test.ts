import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useNetworkRule } from './networkRule'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')
jest.mock('src/services/devopness/api')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useNetworkRule', () => {
  const mockApiMutate = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should be able to return a network rules', () => {
    useSWRMock.mockReturnValue({
      data: {
        data: {
          id: 1,
          name: 'Network rule',
        },
      },
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      isValidating: false,
    })

    const { result } = renderHook(() => useNetworkRule(1))

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data?.id).toBe(1)
    expect(result.current.data?.name).toBe('Network rule')
  })

  it('should be able to return a error', () => {
    const mockError = {
      message: 'Network rules not found',
      status: 404,
    }

    useSWRMock.mockReturnValue({
      data: undefined,
      error: mockError,
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
    })

    const { result } = renderHook(() => useNetworkRule(1))

    expect(result.current.error?.message).toBe('Network rules not found')
    expect(result.current.error?.status).toBe(404)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
    })

    const { result } = renderHook(() => useNetworkRule(1))

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to remove a network rules', async () => {
    // Mock the API response
    const mockDeleteNetworkRule = jest.fn().mockResolvedValue({
      status: 200,
      data: [],
      pageCount: 1,
    })
    devopnessApiMock.networkRules.deleteNetworkRule = mockDeleteNetworkRule

    // Mock apiMutate to actually execute the API call and callbacks
    const mockApiMutate = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess, onError) => {
        try {
          const result = await apiCall()
          onSuccess?.(result)
        } catch (error) {
          onError?.(error)
        }
      })

    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })

    useSWRMock.mockReturnValue({
      data: {
        data: {
          id: 1,
          name: 'Network rule',
        },
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() => useNetworkRule(1))

    await result.current.remove(
      {
        resourceId: 1,
      },
      callbackSuccess,
      callbackError
    )

    expect(mockApiMutate).toHaveBeenCalledTimes(1)
    expect(mockDeleteNetworkRule).toHaveBeenCalledWith(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to remove a network rules', async () => {
    // Mock the API error
    const mockError = {
      status: 503,
      success: false,
      message: 'Service Unavailable',
    }
    const mockDeleteNetworkRule = jest.fn().mockRejectedValue(mockError)
    devopnessApiMock.networkRules.deleteNetworkRule = mockDeleteNetworkRule

    // Mock apiMutate to actually execute the API call and callbacks
    const mockApiMutate = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess, onError) => {
        try {
          const result = await apiCall()
          onSuccess?.(result)
        } catch (error) {
          onError?.(error)
        }
      })

    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })

    useSWRMock.mockReturnValue({
      data: {
        data: {
          id: 1,
          name: 'Network rule',
        },
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() => useNetworkRule(1))

    await result.current.remove(
      {
        resourceId: 1,
      },
      callbackSuccess,
      callbackError
    )

    expect(mockApiMutate).toHaveBeenCalledTimes(1)
    expect(mockDeleteNetworkRule).toHaveBeenCalledWith(1)
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledWith(mockError)
  })
})
