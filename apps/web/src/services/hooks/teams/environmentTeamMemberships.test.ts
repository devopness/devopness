import '@testing-library/jest-dom'

import { SdkModels } from '@devopness/sdk-js'
import { renderHook, waitFor } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useEnvironmentTeamMemberships } from './environmentTeamMemberships'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useEnvironmentTeamMemberships', () => {
  const mockApiMutate = jest.fn()

  const mockUser: SdkModels.UserRelation = {
    id: 1,
    name: 'Test User',
    url_slug: 'test-user',
    email: 'test@example.com',
  }

  const mockOrganization: SdkModels.OrganizationRelation = {
    id: 1,
    name: 'Test Organization',
    url_slug: 'test-organization',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockProject: SdkModels.ProjectRelation = {
    id: 1,
    name: 'Test Project',
    logo_url: null,
    organization: mockOrganization,
    created_by_user: mockUser,
    user_id: mockUser.id,
    os_users: [],
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockEnvironment: SdkModels.EnvironmentRelation = {
    id: 1,
    name: 'Test Environment',
    type: SdkModels.EnvironmentType.Development,
    type_human_readable: 'Development',
    project: mockProject,
    description: null,
    archived_at: null,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockTeam: SdkModels.TeamRelation = {
    id: 2,
    name: 'Test Team',
    organization: mockOrganization,
    photo_url: null,
    created_by_user: mockUser,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockRole: SdkModels.RoleRelation = {
    id: 3,
    name: 'Test Role',
    description: 'A test role',
    permissions: [
      'application:read',
    ],
    is_predefined: false,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockMembership: SdkModels.TeamMembershipRelation = {
    team: mockTeam,
    role: mockRole,
    organization: mockOrganization,
    project: mockProject,
    environment: mockEnvironment,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  const mockData: {
    data: SdkModels.TeamMembershipRelation[]
    pageCount: number
  } = {
    data: [
      mockMembership,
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

  it('should return environment team memberships data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].team?.name).toBe(mockTeam.name)
    expect(result.current.data[0].environment?.name).toBe(mockEnvironment.name)
    expect(result.current.pageCount).toBe(1)
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.isError).toBeFalsy()
  })

  it('should not fetch when environmentId is undefined', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: true,
    })

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: undefined,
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
      useEnvironmentTeamMemberships({
        environmentId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should handle linking a team to environment', async () => {
    const mockLinkTeam = jest.fn().mockResolvedValue({
      data: mockMembership,
    })

    // Mock the API method
    devopnessApi.teams.linkTeamToEnvironment = mockLinkTeam

    const mockApiMutateImpl = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess) => {
        const result = await apiCall()
        onSuccess?.(result)
      })

    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutateImpl,
      isMutating: false,
    })

    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: 1,
      })
    )

    await result.current.link(
      {
        environmentId: 1,
        teamId: 2,
        roleId: 3,
      },
      callbackSuccess,
      callbackError
    )

    await waitFor(() => {
      expect(mockApiMutateImpl).toHaveBeenCalledTimes(1)
      expect(callbackSuccess).toHaveBeenCalledTimes(1)
      expect(callbackError).not.toHaveBeenCalled()
    })
  })

  it('should handle unlinking a team from environment', async () => {
    const mockUnlinkTeam = jest.fn().mockResolvedValue({
      data: { success: true },
    })

    // Mock the API method
    devopnessApi.teams.unlinkTeamFromEnvironment = mockUnlinkTeam

    const mockApiMutateImpl = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess) => {
        const result = await apiCall()
        onSuccess?.(result)
      })

    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutateImpl,
      isMutating: false,
    })

    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: 1,
      })
    )

    await result.current.unlink(
      {
        environmentId: 1,
        teamId: 2,
      },
      callbackSuccess,
      callbackError
    )

    await waitFor(() => {
      expect(mockApiMutateImpl).toHaveBeenCalledTimes(1)
      expect(callbackSuccess).toHaveBeenCalledTimes(1)
      expect(callbackError).not.toHaveBeenCalled()
    })
  })

  it('should handle link error', async () => {
    const mockError = new Error('Link failed')
    const mockLinkTeam = jest.fn().mockRejectedValue(mockError)

    devopnessApi.teams.linkTeamToEnvironment = mockLinkTeam

    const mockApiMutateImpl = jest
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
      apiMutate: mockApiMutateImpl,
      isMutating: false,
    })

    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: 1,
      })
    )

    await result.current.link(
      {
        environmentId: 1,
        teamId: 2,
        roleId: 3,
      },
      callbackSuccess,
      callbackError
    )

    await waitFor(() => {
      expect(mockApiMutateImpl).toHaveBeenCalledTimes(1)
      expect(callbackSuccess).not.toHaveBeenCalled()
      expect(callbackError).toHaveBeenCalledTimes(1)
      expect(callbackError).toHaveBeenCalledWith(mockError)
    })
  })

  it('should return isMutating state', () => {
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: true,
    })

    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useEnvironmentTeamMemberships({
        environmentId: 1,
      })
    )

    expect(result.current.isMutating).toBeTruthy()
  })
})
