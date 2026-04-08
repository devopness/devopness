import '@testing-library/jest-dom'

import { useState } from 'react'
import devopnessApi from 'src/services/devopness/api'
import type { SWRHook } from 'swr'
import useSWR from 'swr'

import { useTeamMember } from './teamMember'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('react')

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const useStateMock = useState as jest.MockedFunction<typeof useState>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team member', () => {
  it('should be able to return a team member', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error).toBeUndefined()
    expect(teamMember.isError).toBeFalsy()
    expect(teamMember.isLoading).toBeFalsy()
    expect(teamMember.teamMember?.team?.id).toBe(1)
    expect(teamMember.teamMember?.user?.id).toBe(1)
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Team member not found',
        status: 404,
      },
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error?.message).toBe('Team member not found')
    expect(teamMember.error?.status).toBe(404)
    expect(teamMember.isError).toBeTruthy()
    expect(teamMember.isLoading).toBeFalsy()
    expect(teamMember.teamMember).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error).toBeUndefined()
    expect(teamMember.isError).toBeFalsy()
    expect(teamMember.isLoading).toBeTruthy()
    expect(teamMember.teamMember).toBeUndefined()
  })

  it('should be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.teams.members.getTeamMember.mockReturnValue({
      status: 200,
      data: {
        data: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.teams.members.deleteTeamMember.mockReturnValue({
      status: 204,
      success: true,
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const teamMember = useTeamMember(1, 1)

    await teamMember.remove(
      {
        resourceId: 1,
        subResourceId: 1,
      },
      callbackSuccess,
      callbackError
    )

    expect(
      devopnessApiMock.teams.members.deleteTeamMember
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.teams.members.deleteTeamMember
    ).toHaveBeenCalledWith(1, 1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.teams.members.getTeamMember.mockReturnValue({
      status: 200,
      data: {
        message: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.teams.members.deleteTeamMember.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const teamMember = useTeamMember(1, 1)

    await teamMember.remove(
      {
        resourceId: 1,
        subResourceId: 1,
      },
      callbackSuccess,
      callbackError
    )

    expect(
      devopnessApiMock.teams.members.deleteTeamMember
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.teams.members.deleteTeamMember
    ).toHaveBeenCalledWith(1, 1)
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })
})
