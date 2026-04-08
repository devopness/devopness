import '@testing-library/jest-dom'

import { SdkModels } from '@devopness/sdk-js'
import { renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useTeamMemberships } from './teamMembershipList'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useTeamMemberships', () => {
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

  // Organization-level membership
  const mockOrganizationMembership: SdkModels.TeamMembershipRelation = {
    team: mockTeam,
    role: mockRole,
    organization: mockOrganization,
    project: null,
    environment: null,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  // Project-level membership
  const mockProjectMembership: SdkModels.TeamMembershipRelation = {
    team: mockTeam,
    role: mockRole,
    organization: mockOrganization,
    project: mockProject,
    environment: null,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  }

  // Environment-level membership
  const mockEnvironmentMembership: SdkModels.TeamMembershipRelation = {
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
      mockOrganizationMembership,
      mockProjectMembership,
      mockEnvironmentMembership,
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
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        teamId: 2,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(3)
    expect(result.current.data[0].team?.name).toBe(mockTeam.name)
    expect(result.current.data[1].team?.name).toBe(mockTeam.name)
    expect(result.current.data[2].team?.name).toBe(mockTeam.name)
    expect(result.current.pageCount).toBe(1)
  })

  it('should filter memberships by organization', () => {
    useSWRMock.mockReturnValue({
      data: {
        data: [
          mockOrganizationMembership,
        ],
        pageCount: 1,
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        teamId: 2,
        page: 1,
        perPage: 10,
        filterBy: 'organization',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].organization?.name).toBe(
      mockOrganization.name
    )
    expect(result.current.data[0].project).toBeNull()
    expect(result.current.data[0].environment).toBeNull()
    expect(result.current.pageCount).toBe(1)
  })

  it('should filter memberships by project', () => {
    useSWRMock.mockReturnValue({
      data: {
        data: [
          mockProjectMembership,
        ],
        pageCount: 1,
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        teamId: 2,
        page: 1,
        perPage: 10,
        filterBy: 'project',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].project?.name).toBe(mockProject.name)
    expect(result.current.data[0].environment).toBeNull()
    expect(result.current.pageCount).toBe(1)
  })

  it('should filter memberships by environment', () => {
    useSWRMock.mockReturnValue({
      data: {
        data: [
          mockEnvironmentMembership,
        ],
        pageCount: 1,
      },
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
        teamId: 2,
        page: 1,
        perPage: 10,
        filterBy: 'environment',
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].environment?.name).toBe(mockEnvironment.name)
    expect(result.current.pageCount).toBe(1)
  })

  it('should not fetch when teamId is undefined', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: true,
    })

    const { result } = renderHook(() =>
      useTeamMemberships({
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
      useTeamMemberships({
        teamId: 1,
      })
    )

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })
})
