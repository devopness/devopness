import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useNetworkRules } from './networkRuleList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useNetworkRules', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test Rule',
        protocol: 'TCP',
        port: 80,
      },
    ],
    pageCount: 1,
  }

  it('should return network rules data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useNetworkRules({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Rule')
    expect(result.current.pageCount).toBe(1)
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
      useNetworkRules({
        environmentId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })

  it('should not fetch when environmentId is undefined', () => {
    const { result } = renderHook(() =>
      useNetworkRules({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeFalsy()
  })
})
