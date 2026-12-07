import '@testing-library/jest-dom'
import { SdkModels } from '@devopness/sdk-js'
import { fireEvent, render, within, waitFor } from 'tests-utils/custom-render'

import { ProgressViewerTable } from '.'

const mockShouldExpandLogsByDefault = jest.fn()

jest.mock('src/services/hooks/log', () => ({
  useLog: () => ({ data: undefined }),
}))

jest.mock('./ProgressViewerDrawer', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('src/utils/LoggerUtils', () => ({
  __esModule: true,
  default: () => <div data-testid="action-log" />,
}))

jest.mock('src/utils/shouldExpandActionLogsByDefault', () => ({
  shouldExpandLogsByDefault: (...args: unknown[]) =>
    mockShouldExpandLogsByDefault(...args),
}))

const action = {
  id: 1,
  status: SdkModels.ActionStatus.Completed,
  resource: { id: 10 },
  children: [],
  parent: null,
  targets: [
    {
      resource_type: 'server',
      resource_id: 10,
      resource_data: { hostname: 'server-1' },
      total_steps: 2,
      status: SdkModels.ActionStatus.Completed,
      status_human_readable: 'Completed',
      steps: [
        {
          id: 1,
          action_target_id: 10,
          order: 1,
          name: 'Failed step',
          status: SdkModels.ActionStatus.Failed,
          status_human_readable: 'Failed',
          started_at: null,
          completed_at: null,
          created_at: '',
          updated_at: '',
        },
        {
          id: 2,
          action_target_id: 10,
          order: 2,
          name: 'Completed step',
          status: SdkModels.ActionStatus.Completed,
          status_human_readable: 'Completed',
          started_at: null,
          completed_at: null,
          created_at: '',
          updated_at: '',
        },
      ],
    },
    {
      resource_type: 'server',
      resource_id: 11,
      resource_data: { hostname: 'server-2' },
      total_steps: 2,
      status: SdkModels.ActionStatus.Completed,
      status_human_readable: 'Completed',
      steps: [
        {
          id: 3,
          action_target_id: 11,
          order: 1,
          name: 'Second target step',
          status: SdkModels.ActionStatus.Completed,
          status_human_readable: 'Completed',
          started_at: null,
          completed_at: null,
          created_at: '',
          updated_at: '',
        },
        {
          id: 4,
          action_target_id: 11,
          order: 2,
          name: 'Another second target step',
          status: SdkModels.ActionStatus.Completed,
          status_human_readable: 'Completed',
          started_at: null,
          completed_at: null,
          created_at: '',
          updated_at: '',
        },
      ],
    },
  ],
} as unknown as SdkModels.Action

describe('ProgressViewerTable', () => {
  it('initially expands every target row and disables its STEPS control', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    const { container } = render(<ProgressViewerTable action={action} />)

    await waitFor(() => {
      const body = container.querySelector('tbody')
      expect(body).toBeInTheDocument()
    })

    const body = container.querySelector('tbody')

    const firstTargetRow = within(body as HTMLElement)
      .getByText('server-1')
      .closest('tr') as HTMLElement
    const firstStepsButton = within(firstTargetRow).getByRole('button', {
      name: /STEPS/,
    })
    expect(firstStepsButton).toBeInTheDocument()
    expect(firstStepsButton).toHaveAccessibleName(/arrowUp icon STEPS/)
    expect(firstStepsButton).toBeDisabled()
    expect(
      within(body as HTMLElement).getByText('Failed step')
    ).toBeInTheDocument()

    const secondTargetRow = within(body as HTMLElement)
      .getByText('server-2')
      .closest('tr') as HTMLElement
    const secondStepsButton = within(secondTargetRow).getByRole('button', {
      name: /STEPS/,
    })
    expect(secondStepsButton).toBeInTheDocument()
    expect(secondStepsButton).toBeDisabled()
    expect(
      within(body as HTMLElement).getByText('Second target step')
    ).toBeInTheDocument()
  })

  it('allows toggling a target row that is not expanded by default', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(false)
    const { container } = render(<ProgressViewerTable action={action} />)

    const body = container.querySelector('tbody') as HTMLElement
    const firstTargetRow = within(body)
      .getByText('server-1')
      .closest('tr') as HTMLElement
    const stepsButton = within(firstTargetRow).getByRole('button', {
      name: /STEPS/,
    })

    expect(stepsButton).not.toBeDisabled()
    expect(within(body).queryByText('Failed step')).toBeNull()

    fireEvent.click(stepsButton)
    await waitFor(() => {
      expect(within(body).getByText('Failed step')).toBeInTheDocument()
    })

    fireEvent.click(
      within(firstTargetRow).getByRole('button', { name: /STEPS/ })
    )
    await waitFor(() => {
      expect(within(body).queryByText('Failed step')).toBeNull()
    })
  })

  it('does not expand a target row when clicking the row itself', () => {
    mockShouldExpandLogsByDefault.mockReturnValue(false)
    const { container } = render(<ProgressViewerTable action={action} />)

    const body = container.querySelector('tbody') as HTMLElement
    const firstTargetRow = within(body)
      .getByText('server-1')
      .closest('tr') as HTMLElement

    fireEvent.click(firstTargetRow)

    expect(within(body).queryByText('Failed step')).toBeNull()
  })

  it('initially expands a single-step LOG row and disables its control', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    const firstTarget = action.targets?.[0]
    const firstStep = firstTarget?.steps?.[0]
    if (!firstTarget || !firstStep) {
      throw new Error('Expected the action fixture to include a target step')
    }

    const singleTargetAction = {
      ...action,
      targets: [
        {
          ...firstTarget,
          steps: [firstStep],
        },
      ],
    } as unknown as SdkModels.Action
    const { container } = render(
      <ProgressViewerTable action={singleTargetAction} />
    )

    await waitFor(() => {
      expect(
        within(container.querySelector('tbody') as HTMLElement).getByTestId(
          'action-log'
        )
      ).toBeInTheDocument()
    })

    const body = container.querySelector('tbody') as HTMLElement
    const logButton = within(body).getByRole('button', { name: /LOG/ })

    expect(logButton).toBeDisabled()
  })

  it('allows toggling a single-step LOG row that is not expanded by default', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(false)
    const firstTarget = action.targets?.[0]
    const firstStep = firstTarget?.steps?.[0]
    if (!firstTarget || !firstStep) {
      throw new Error('Expected the action fixture to include a target step')
    }

    const singleTargetAction = {
      ...action,
      targets: [
        {
          ...firstTarget,
          steps: [firstStep],
        },
      ],
    } as unknown as SdkModels.Action
    const { container } = render(
      <ProgressViewerTable action={singleTargetAction} />
    )
    const body = container.querySelector('tbody') as HTMLElement
    const logButton = within(body).getByRole('button', { name: /LOG/ })

    expect(within(body).queryByTestId('action-log')).toBeNull()
    expect(logButton).not.toBeDisabled()

    fireEvent.click(logButton)
    await waitFor(() => {
      expect(within(body).getByTestId('action-log')).toBeInTheDocument()
    })

    fireEvent.click(within(body).getByRole('button', { name: /LOG/ }))
    await waitFor(() => {
      expect(within(body).queryByTestId('action-log')).toBeNull()
    })
  })
})
