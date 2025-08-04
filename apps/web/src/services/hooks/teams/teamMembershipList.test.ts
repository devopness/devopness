import '@testing-library/jest-dom'
import { renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import { useTeamMemberships } from './teamMembershipList'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import devopnessApi from 'src/services/devopness/api'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useTeamMemberships', () => {
  const mockApiMutate = jest.fn()
  const mockData = {
    data: [
      {
        id: 1,
        team_id: 1,
        role_id: 2,
        name: 'Test Team',
      },
    ],
    pageCount: 1,
  }

  beforeEach(() => {
    jest.resetAllMocks()
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should return team memberships data successfully', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Team')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle linking a team', async () => {
    const mockLinkTeam = jest.fn().mockResolvedValue({
      status: 200,
    })
    devopnessApiMock.environments.teams.linkTeamToEnvironment = mockLinkTeam

    const mockApiMutate = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess, onError) => {
        try {
          const result = await apiCall()
          onSuccess?.(result)
        } catch (error) {
          onError?.(error)
        }
      })
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
    useSWRMock.mockReturnValue({
      isLoading: true,
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() =>
      useTeamMemberships({
        environmentId: 1,
      })
    )

    await result.current.linkTeam(
      { environmentId: 1, teamId: 2, roleId: 3 },
      callbackSuccess,
      callbackError
    )

    expect(mockApiMutate).toHaveBeenCalledTimes(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not fetch when environmentId is undefined', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })

  it('should handle error state', () => {
    const mockError = { message: 'Failed to fetch', status: 500 }
    useSWRMock.mockReturnValue({
      isLoading: false,
      data: undefined,
      error: mockError,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        environmentId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })
})
