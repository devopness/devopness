import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useEnvironments } from './environmentList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useEnvironments', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Production',
        type: 'production',
      },
    ],
    pageCount: 1,
  }

  it('should return environments data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useEnvironments({
        projectId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Production')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle archived environments', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useEnvironments({
        projectId: 1,
        page: 1,
        perPage: 10,
        getArchivedEnvironments: true,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch environments',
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
      useEnvironments({
        projectId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.data).toHaveLength(0)
  })

  it('should not fetch when projectId is undefined', () => {
    const { result } = renderHook(() =>
      useEnvironments({
        projectId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeFalsy()
  })
})
