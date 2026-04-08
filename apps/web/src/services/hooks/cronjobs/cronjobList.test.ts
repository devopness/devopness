import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useCronJobs } from './cronjobList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useCronJobs', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test Cron Job',
        schedule: '* * * * *',
      },
    ],
    pageCount: 1,
  }

  it('should return cron jobs data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useCronJobs({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Cron Job')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch cron jobs',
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
      useCronJobs({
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
      useCronJobs({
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
      useCronJobs({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })
})
