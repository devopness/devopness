import '@testing-library/jest-dom'
import React from 'react'

import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import notistack from 'notistack'
import useSWR from 'swr'

import TeamMemberRemove from '.'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('notistack', () => ({
  useSnackbar: jest.fn(),
}))

const enqueueSnackbar = jest.fn()
const closeSnackbar = jest.fn()
const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

jest
  .spyOn(notistack, 'useSnackbar')
  .mockImplementation(() => ({ enqueueSnackbar, closeSnackbar }))

describe('Team member remove', () => {
  it('should be able to correctly render "Loading" in "Team member" remove page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: undefined,
    })

    render(<TeamMemberRemove teamId="1" teamMemberId="1" projectId="1" />)

    const loading = screen.getByLabelText(/loading/i)

    expect(loading).toBeInTheDocument()
  })

  it('should be able to correctly render "Form" in "Team member" remove page', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
            name: 'John Doe',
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
          },
          team: {
            id: 1,
            name: 'Team name',
          },
        },
      },
    })

    render(<TeamMemberRemove teamId="1" teamMemberId="1" projectId="1" />)

    const alert = screen.getAllByText(/this will permanently remove./i)
    const firstHeader = screen.getByText(/are you absolutely sure\?/i)
    const firstSubHeader = screen.getByText(
      /unexpected bad things will happen if you remove this item, all links it contains will be deleted./i
    )
    const firstInputLabel = screen.getByRole('label', {
      name: /remove this item/i,
    })
    const secondInputLabel = screen.getByRole('label', {
      name: /enter the name of this item/i,
    })
    const firstInput = screen.getByRole('input', {
      name: /teamMemberName/i,
    })
    const secondInput = screen.getByRole('input', {
      name: /teamMemberConfirmName/i,
    })
    const cancelButton = screen.getByRole('button', {
      name: /cancel/i,
    })
    const nextButton = screen.getByRole('button', {
      name: /next/i,
    })

    const secondHeader = screen.getByText(/this action cannot be undone/i)
    const secondSubHeader = screen.getByText(
      /are you sure you would like to permanently remove this item\? This process removes all resources linked to that record./i
    )
    const confirmationHeader = screen.getByText(
      /you are about to remove this item:/i
    )
    const confirmationData = screen.getByText(/team member: john doe/i)

    expect(alert.length).toBe(2)
    expect(firstHeader).toBeInTheDocument()
    expect(firstSubHeader).toBeInTheDocument()
    expect(firstInputLabel).toBeInTheDocument()
    expect(secondInputLabel).toBeInTheDocument()
    expect(firstInput).toBeInTheDocument()
    expect(secondInput).toBeInTheDocument()
    expect(cancelButton).toBeInTheDocument()
    expect(nextButton).toBeInTheDocument()
    expect(firstInput).toHaveValue('John Doe')
    expect(secondInput).toHaveValue('')
    expect(cancelButton.closest('button')).not.toBeDisabled()
    expect(nextButton.closest('button')).toBeDisabled()

    expect(secondHeader).toBeInTheDocument()
    expect(secondSubHeader).toBeInTheDocument()
    expect(confirmationHeader).toBeInTheDocument()
    expect(confirmationData).toBeInTheDocument()
  })

  it('should be able to correctly render "Team Member" remove form and enable "Next" button', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
            name: 'John Doe',
          },
        },
      },
    })
    devopnessApiMock.teams.members.deleteTeamMember.mockReturnValue({
      status: 204,
      success: true,
    })

    render(<TeamMemberRemove teamId="1" teamMemberId="1" projectId="1" />)

    const firstInput = screen.getByRole('input', {
      name: /teamMemberName/i,
    })
    const secondInput = screen.getByRole('input', {
      name: /teamMemberConfirmName/i,
    })
    const cancelButton = screen.getByRole('button', {
      name: /cancel/i,
    })
    const nextButton = screen.findByRole('button', {
      name: /next/i,
    })

    fireEvent.change(secondInput, { target: { value: 'John Doe' } })
    fireEvent.blur(secondInput)

    expect(firstInput).toHaveValue('John Doe')
    expect(secondInput).toHaveValue('John Doe')
    expect(cancelButton.closest('button')).not.toBeDisabled()
    expect((await nextButton).closest('button')).not.toBeDisabled()

    const nextButtonLoaded = await nextButton

    nextButtonLoaded.click()

    await waitFor(() => {
      const previousButton = screen.getByRole('button', {
        name: /previous/i,
      })
      expect(previousButton).toBeInTheDocument()
    })

    await waitFor(() => {
      const confirmButton = screen.getByRole('button', {
        name: /confirm/i,
      })

      expect(confirmButton).toBeInTheDocument()

      confirmButton.click()

      expect(devopnessApiMock.teams.members.deleteTeamMember).toBeCalledTimes(1)
    })
  })
})
