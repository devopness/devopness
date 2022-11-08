import '@testing-library/jest-dom'

import { useState } from 'react'

import useSWR, { SWRHook } from 'swr'

import { useTeam } from './team'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('react')

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const useStateMock = useState as jest.MockedFunction<typeof useState>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team', () => {
  it('should be able to return a team', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Team name',
        },
      },
    })
    useStateMock.mockReturnValue([true, () => null])

    const team = useTeam(1)

    expect(team.error).toBeUndefined()
    expect(team.isError).toBeFalsy()
    expect(team.isLoading).toBeFalsy()
    expect(team.team?.id).toBe(1)
    expect(team.team?.name).toBe('Team name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Team not found',
        status: 404,
      },
      data: undefined,
    })
    useStateMock.mockReturnValue([true, () => null])

    const team = useTeam(1)

    expect(team.error.message).toBe('Team not found')
    expect(team.error.status).toBe(404)
    expect(team.isError).toBeTruthy()
    expect(team.isLoading).toBeFalsy()
    expect(team.team).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    useStateMock.mockReturnValue([true, () => null])

    const team = useTeam(1)

    expect(team.error).toBeUndefined()
    expect(team.isError).toBeFalsy()
    expect(team.isLoading).toBeTruthy()
    expect(team.team).toBeUndefined()
  })

  it('should be able to remove a team', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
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
    devopnessApiMock.teams.getTeam.mockReturnValue({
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
    devopnessApiMock.teams.deleteTeam.mockReturnValue({
      status: 204,
      success: true,
    })
    useStateMock.mockReturnValue([false, () => null])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const team = useTeam(1)

    await team.remove(1, callbackSuccess, callbackError)

    expect(devopnessApiMock.teams.deleteTeam).toBeCalledTimes(1)
    expect(devopnessApiMock.teams.deleteTeam).toBeCalledWith(1)
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should not be able to remove a team', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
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
    devopnessApiMock.teams.getTeam.mockReturnValue({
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
    devopnessApiMock.teams.deleteTeam.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })
    useStateMock.mockReturnValue([false, () => null])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const team = useTeam(1)

    await team.remove(1, callbackSuccess, callbackError)

    expect(devopnessApiMock.teams.deleteTeam).toBeCalledTimes(1)
    expect(devopnessApiMock.teams.deleteTeam).toBeCalledWith(1)
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })
})
