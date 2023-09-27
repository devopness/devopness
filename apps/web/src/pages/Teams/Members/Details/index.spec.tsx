import '@testing-library/jest-dom'
import React from 'react'

import { render, screen } from '@testing-library/react'
import useSWR from 'swr'

import TeamMemberDetails from '.'
import devopnessApi from '../../../../services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team member details', () => {
  it('should be able to correctly render "Loading" in "Team member" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: undefined,
    })

    render(
      <TeamMemberDetails
        teamId="1"
        teamMemberId="1"
      />
    )

    const loading = screen.getByLabelText(/loading/i)

    expect(loading).toBeInTheDocument()
  })

  it('should be able to correctly render "Details" in "Team member" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
            name: 'John Doe',
            email: 'johndoe@email.com',
            active: true,
            created_at: '08-05-2022 14:34:22',
            updated_at: '10-22-2022 20:16:15',
          },
          team: {
            id: 1,
            name: 'Team name',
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
            name: 'John Doe',
            email: 'johndoe@email.com',
            active: true,
            created_at: '08-05-2022 14:34:22',
            updated_at: '10-22-2022 20:16:15',
          },
          team: {
            id: 1,
            name: 'Team name',
          },
        },
      },
    })

    render(
      <TeamMemberDetails
        teamId="1"
        teamMemberId="1"
      />
    )

    const teamHeader = screen.getByText(/^team$/i)
    const teamNameLabel = screen.getAllByText(/^name:$/i)
    const teamNameValue = screen.getByText(/^team name$/i)

    const userHeader = screen.getByText(/^user$/i)
    const userNameLabel = screen.getAllByText(/^name:$/i)
    const userNameValue = screen.getByText(/^john doe$/i)
    const userEmailLabel = screen.getByText(/^email:$/i)
    const userEmailValue = screen.getByText(/^johndoe@email.com$/i)
    const userActiveLabel = screen.getByText(/^active:$/i)
    const userActiveValue = screen.getByText(/^yes$/i)

    const detailsHeader = screen.getByText(/^details$/i)
    const detailsCreatedAtLabel = screen.getByText(/^created at:$/i)
    const detailsCreatedAtValue = screen.getByText(
      /^august 05, 2022, 14:34:22$/i
    )
    const detailsUpdatedAtLabel = screen.getByText(/^Last updated:$/i)
    const detailsUpdatedAtValue = screen.getByText(
      /^october 22, 2022, 20:16:15$/i
    )

    expect(teamHeader).toBeInTheDocument()
    expect(teamNameLabel[0]).toBeInTheDocument()
    expect(teamNameValue).toBeInTheDocument()

    expect(userHeader).toBeInTheDocument()
    expect(userNameLabel[1]).toBeInTheDocument()
    expect(userNameValue).toBeInTheDocument()
    expect(userEmailLabel).toBeInTheDocument()
    expect(userEmailValue).toBeInTheDocument()
    expect(userActiveLabel).toBeInTheDocument()
    expect(userActiveValue).toBeInTheDocument()

    expect(detailsHeader).toBeInTheDocument()
    expect(detailsCreatedAtLabel).toBeInTheDocument()
    expect(detailsCreatedAtValue).toBeInTheDocument()
    expect(detailsUpdatedAtLabel).toBeInTheDocument()
    expect(detailsUpdatedAtValue).toBeInTheDocument()
  })
})
