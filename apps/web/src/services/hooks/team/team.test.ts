import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import type { SWRHook } from 'swr'
import useSWR from 'swr'

import { useTeam } from './team'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team', () => {
  it('should be able to return a team', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Team name',
        },
      },
    })

    const { result: team } = renderHook(() => useTeam(1))

    expect(team.current.error).toBeUndefined()
    expect(team.current.isError).toBeFalsy()
    expect(team.current.isLoading).toBeFalsy()
    expect(team.current.team?.id).toBe(1)
    expect(team.current.team?.name).toBe('Team name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Team not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: team } = renderHook(() => useTeam(1))

    expect(team.current.error.message).toBe('Team not found')
    expect(team.current.error.status).toBe(404)
    expect(team.current.isError).toBeTruthy()
    expect(team.current.isLoading).toBeFalsy()
    expect(team.current.team).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: team } = renderHook(() => useTeam(1))

    expect(team.current.error).toBeUndefined()
    expect(team.current.isError).toBeFalsy()
    expect(team.current.isLoading).toBeTruthy()
    expect(team.current.team).toBeUndefined()
  })

  it('should be able to remove a team', async () => {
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
    devopnessApiMock.teams.deleteTeam.mockReturnValue({
      status: 204,
      success: true,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: team } = renderHook(() => useTeam(1))

    await act(() => team.current.remove(1, callbackSuccess, callbackError))

    expect(devopnessApiMock.teams.deleteTeam).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.teams.deleteTeam).toHaveBeenCalledWith(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to remove a team', async () => {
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
    devopnessApiMock.teams.deleteTeam.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: team } = renderHook(() => useTeam(1))

    await act(() => team.current.remove(1, callbackSuccess, callbackError))

    expect(devopnessApiMock.teams.deleteTeam).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.teams.deleteTeam).toHaveBeenCalledWith(1)
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })

  it('should be able to edit a team', async () => {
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
            name: 'Team original name',
          },
        },
      },
    })
    devopnessApiMock.teams.updateTeam.mockReturnValue({
      status: 204,
      success: true,
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: team } = renderHook(() => useTeam(1))

    await act(() =>
      team.current.update(
        1,
        {
          id: 1,
          name: 'Team altered name',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.teams.updateTeam).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.teams.updateTeam).toHaveBeenCalledWith(1, {
      id: 1,
      name: 'Team altered name',
    })
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to edit a team', async () => {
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
    devopnessApiMock.teams.updateTeam.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: team } = renderHook(() => useTeam(1))

    await act(() =>
      team.current.update(
        1,
        {
          id: 1,
          name: 'Team altered name',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.teams.updateTeam).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.teams.updateTeam).toHaveBeenCalledWith(1, {
      id: 1,
      name: 'Team altered name',
    })
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })
})
