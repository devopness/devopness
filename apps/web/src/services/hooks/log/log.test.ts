import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR, { preload } from 'swr'

import { preloadActionLog, useLog } from './log'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const preloadMock = preload as jest.MockedFunction<typeof preload>

describe('useLog', () => {
  const mockLogData = {
    data: {
      target: {
        id: 366,
        hostname: 'test',
        provider_name: 'digitalocean',
      },
    },
  }

  const mockActionId = 123
  const mockTargetId = 456
  const mockActionStepOrder = 1

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return log data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockLogData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useLog(mockActionId, mockTargetId, mockActionStepOrder)
    )

    expect(result.current.data).toEqual(mockLogData.data)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle loading state correctly', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: true,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useLog(mockActionId, mockTargetId, mockActionStepOrder)
    )

    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle error state correctly', () => {
    const mockError = {
      message: 'Failed to fetch log',
      status: 500,
    }

    useSWRMock.mockReturnValue({
      data: undefined,
      error: mockError,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useLog(mockActionId, mockTargetId, mockActionStepOrder)
    )

    expect(result.current.isError).toBeTruthy()
    expect(result.current.error).toBe(mockError)
    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should not fetch when actionId is undefined', () => {
    useSWRMock.mockReturnValue({
      data: {
        data: [],
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useLog(undefined, mockTargetId, mockActionStepOrder)
    )

    expect(useSWRMock).toHaveBeenCalledWith(
      null,
      expect.any(Function),
      expect.any(Object)
    )
    expect(result.current.data).toEqual([])
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('handles a failed background preload', async () => {
    preloadMock.mockReturnValue(
      Promise.reject(new Error('log unavailable')) as never
    )

    await expect(
      preloadActionLog(mockActionId, mockTargetId, mockActionStepOrder)
    ).resolves.toBeUndefined()
  })
})
