import '@testing-library/jest-dom'

import useSWR from 'swr'

import { useTeam } from './team'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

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
        message: 'Team member not found',
        status: 404,
      },
      data: undefined,
    })

    const team = useTeam(1)

    expect(team.error.message).toBe('Team member not found')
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

    const team = useTeam(1)

    expect(team.error).toBeUndefined()
    expect(team.isError).toBeFalsy()
    expect(team.isLoading).toBeTruthy()
    expect(team.team).toBeUndefined()
  })
})
