import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useRoles } from './roleList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useRoles', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Admin',
        permissions: [
          'read',
          'write',
        ],
      },
    ],
    pageCount: 1,
  }

  it('should return roles data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useRoles({
        urlSlug: '1',
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Admin')
  })

  it('should not fetch when urlSlug is undefined', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })
    const { result } = renderHook(() =>
      useRoles({
        urlSlug: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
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
      useRoles({
        urlSlug: '1',
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })
})
