import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useTeamMembers } from './teamMemberList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useTeamMembers', () => {
  const mockData = {
    data: [
      {
        id: 1,
        user: {
          name: 'John Doe',
          email: 'john@example.com',
        },
        role: 'member',
      },
    ],
    pageCount: 1,
  }

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('should return team members data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMembers({
        teamId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].user?.name).toBe('John Doe')
    expect(result.current.pageCount).toBe(1)
  })

  it('should not fetch when teamId is undefined', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMembers({
        teamId: undefined,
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
      useTeamMembers({
        teamId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })
})
