import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useNetworks } from './networkList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useNetworks', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test Network',
        provider: 'aws',
      },
    ],
    pageCount: 1,
  }

  it('should return networks data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useNetworks({
        environmentId: 1,
        page: 1,
        perPage: 10,
        includeDefaultNetwork: true,
        providerName: 'aws',
        regionName: 'us-east-1',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Network')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle different fetch modes', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useNetworks({
        environmentId: 1,
        providerName: 'aws',
        fetchMode: 'provider',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch networks',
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
      useNetworks({
        environmentId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })

  it('should not fetch when required parameters are missing', () => {
    const { result } = renderHook(() =>
      useNetworks({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeFalsy()
  })
})
