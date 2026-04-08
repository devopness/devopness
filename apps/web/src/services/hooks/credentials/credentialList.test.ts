import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useCredentials } from './credentialList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useCredentials', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test Credential',
        type: 'cloud_provider',
      },
    ],
    pageCount: 1,
  }

  it('should return credentials data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useCredentials({
        environmentId: 1,
        page: 1,
        perPage: 50,
        provider: 'aws',
        type: 'cloud_provider',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].id).toBe(1)
    expect(result.current.pageCount).toBe(1)
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should use default pagination values', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useCredentials({
        environmentId: 1,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.isError).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch credentials',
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
      useCredentials({
        environmentId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.data).toHaveLength(0)
  })

  it('should not fetch when environmentId is undefined', () => {
    const { result } = renderHook(() =>
      useCredentials({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeFalsy()
  })
})
