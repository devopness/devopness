import '@testing-library/jest-dom'
import { renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import { useTeamInvitation } from './teamInvitation'

// Mock dependencies
jest.mock('swr')

// Setup type-safe mocks
const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('useTeamInvitation', () => {
  beforeEach(() => {
    jest.resetAllMocks()
  })

  it('should return team invitation data successfully', () => {
    const mockData = {
      data: [
        {
          id: 'ec1005d1-5101-4246-81d5-9f381f7fd33a',
          status: 'pending',
          team: {
            id: 1,
            name: 'Test Team',
          },
        },
      ],
    }

    useSWRMock.mockReturnValue({
      isLoading: false,
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamInvitation({
        teamId: 1,
        teamInvitationId: 'ec1005d1-5101-4246-81d5-9f381f7fd33a',
      })
    )

    expect(result.current.data).toBe(mockData.data[0])
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch invitation',
      status: 404,
    }

    useSWRMock.mockReturnValue({
      isLoading: false,
      data: undefined,
      error: mockError,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamInvitation({
        teamId: 1,
        teamInvitationId: 'ec1005d1-5101-4246-81d5-9f381f7fd33a',
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should handle loading state', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamInvitation({
        teamId: 1,
        teamInvitationId: 'ec1005d1-5101-4246-81d5-9f381f7fd33a',
      })
    )

    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })
})
