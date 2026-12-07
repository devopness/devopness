import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useUserTeamInvitations } from './userTeamInvitationList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useUserTeamInvitations', () => {
  const mockData = {
    data: [
      {
        id: 1,
        team: 'Test Team',
        role: 'member',
      },
    ],
    pageCount: 1,
  }

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('should return team invitations data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useUserTeamInvitations({
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].team).toBe('Test Team')
  })

  it('should not fetch when shouldFetch is false', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })
    const { result } = renderHook(() =>
      useUserTeamInvitations({
        shouldFetch: false,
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

    const { result } = renderHook(() => useUserTeamInvitations())

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })
})
