import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useApplications } from './applicationList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useApplications', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test App',
      },
    ],
    pageCount: 1,
  }

  it('should return applications data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useApplications({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].id).toBe(1)
    expect(result.current.pageCount).toBe(1)
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch',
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
      useApplications({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.data).toHaveLength(0)
  })

  it('should handle loading state', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useApplications({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toHaveLength(0)
  })

  it('should not fetch when environmentId is undefined', () => {
    const { result } = renderHook(() =>
      useApplications({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })
})
