import '@testing-library/jest-dom'

import useSWR from 'swr'

import { useTeamMember } from './teamMember'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Team member', () => {
  it('should be able return a team member', () => {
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

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error).toBeUndefined()
    expect(teamMember.isError).toBeFalsy()
    expect(teamMember.isLoading).toBeFalsy()
    expect(teamMember.teamMember?.team.id).toBe(1)
    expect(teamMember.teamMember?.user.id).toBe(1)
  })

  it('should be able return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Team member not found',
        status: 404,
      },
      data: undefined,
    })

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error.message).toBe('Team member not found')
    expect(teamMember.error.status).toBe(404)
    expect(teamMember.isError).toBeTruthy()
    expect(teamMember.isLoading).toBeFalsy()
    expect(teamMember.teamMember).toBeUndefined()
  })

  it('should be able return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const teamMember = useTeamMember(1, 1)

    expect(teamMember.error).toBeUndefined()
    expect(teamMember.isError).toBeFalsy()
    expect(teamMember.isLoading).toBeTruthy()
    expect(teamMember.teamMember).toBeUndefined()
  })
})
