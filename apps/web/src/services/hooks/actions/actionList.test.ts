import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useActions } from './actionList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useActions', () => {
  const mockActionData = {
    data: [
      {
        id: 1,
        type: 'deploy',
        status: 'pending',
      },
      {
        id: 2,
        type: 'delete',
        status: 'failed',
      },
    ],
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return actions data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockActionData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useActions({
        fetch: true,
      })
    )

    expect(result.current.data).toEqual(mockActionData.data)
    expect(result.current.data).toHaveLength(2)
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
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
      useActions({
        fetch: true,
      })
    )

    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle error state correctly', () => {
    const mockError = {
      message: 'Failed to fetch actions',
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
      useActions({
        fetch: true,
      })
    )

    expect(result.current.isError).toBeTruthy()
    expect(result.current.error).toBe(mockError)
    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should not fetch when the "fetch" flag is false', () => {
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
      useActions({
        fetch: false,
      })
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
})
