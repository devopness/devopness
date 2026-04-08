import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useTeamEnvironmentMembership } from './teamEnvironmentMembershipList'

jest.mock('swr')
const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

jest.mock('src/services/devopness/api')

describe('useTeamEnvironmentMembership', () => {
  const mockData = {
    data: [
      {
        id: 1,
        environment: {
          id: 20,
          name: 'Test Environment',
        },
        role: {
          id: 3,
          name: 'Admin',
        },
      },
    ],
    pageCount: 2,
  }

  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('should return memberships data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamEnvironmentMembership({
        teamId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].environment?.name).toBe('Test Environment')
    expect(result.current.pageCount).toBe(2)
    expect(result.current.isError).toBe(false)
    expect(result.current.isLoading).toBe(false)
  })

  it('should return loading state when no data and no error', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamEnvironmentMembership({
        teamId: 1,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBe(true)
    expect(result.current.isError).toBe(false)
  })

  it('should return error state when fetch fails', () => {
    const mockError = {
      message: 'Failed to fetch team memberships',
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
      useTeamEnvironmentMembership({
        teamId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBe(true)
    expect(result.current.isLoading).toBe(false)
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
      useTeamEnvironmentMembership({
        teamId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBe(true)
    expect(result.current.pageCount).toBe(0)
  })

  it('should expose mutate function from SWR', () => {
    const mockMutate = jest.fn()
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: mockMutate,
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamEnvironmentMembership({
        teamId: 1,
      })
    )

    expect(result.current.mutate).toBe(mockMutate)
  })
})
