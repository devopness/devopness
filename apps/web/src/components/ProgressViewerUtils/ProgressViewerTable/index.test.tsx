import '@testing-library/jest-dom'
import { SdkModels } from '@devopness/sdk-js'
import { preloadActionLog } from 'src/services/hooks/log'
import { fireEvent, render, within, waitFor } from 'tests-utils/custom-render'

import { ProgressViewerTable } from '.'

const mockShouldExpandLogsByDefault = jest.fn()

interface MockLogData {
  data?: { step?: { output?: string | null } }
  isLoading?: boolean
}

const mockUseLog = jest.fn((..._args: unknown[]): MockLogData => ({
  data: undefined,
}))

jest.mock('src/services/hooks/log', () => ({
  useLog: (...args: unknown[]) => mockUseLog(...args),
  preloadActionLog: jest.fn(),
}))

jest.mock('./ProgressViewerDrawer', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('src/utils/LoggerUtils', () => ({
  __esModule: true,
  default: ({ text }: { text?: string }) => (
    <div data-testid="action-log">{text ?? 'Loading...'}</div>
  ),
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
      started_at: '2026-12-09T18:17:00Z',
      created_at: '2026-12-09T18:16:00Z',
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
          created_at: '2026-12-09T18:18:00Z',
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
  beforeEach(() => {
    jest.clearAllMocks()
    mockShouldExpandLogsByDefault.mockImplementation(
      jest.requireActual('src/utils/shouldExpandActionLogsByDefault')
        .shouldExpandLogsByDefault
    )
    mockUseLog.mockReturnValue({ data: undefined })
  })

  it('keeps the first loaded step grouped while a multi-step action runs', () => {
    const target = action.targets![0]
    const running = {
      ...target,
      status: SdkModels.ActionStatus.InProgress,
      steps: [target.steps![1]],
    }
    const { getByRole, getByText, queryByTestId } = render(
      <ProgressViewerTable
        action={{ ...action, status: running.status, targets: [running] }}
      />
    )

    expect(getByRole('button', { name: /STEPS/ })).toBeInTheDocument()
    expect(queryByTestId('action-log')).toBeNull()
    fireEvent.click(getByText('Completed step'))
    expect(mockUseLog).toHaveBeenCalledWith(1, 10, 2)
    fireEvent.click(getByText('Completed step'))
    expect(queryByTestId('action-log')).toBeNull()
  })

  it('keeps a finished single step accessible when the planned count is unknown', () => {
    const target = action.targets![0]
    const targets = [
      { ...target, total_steps: null, steps: [target.steps![1]] },
    ]
    const { getByRole, getByTestId, queryByTestId } = render(
      <ProgressViewerTable action={{ ...action, targets }} />
    )

    expect(getByTestId('action-log')).toBeInTheDocument()
    fireEvent.click(getByRole('button', { name: /LOG/ }))
    expect(queryByTestId('action-log')).toBeNull()
  })

  it('groups later targets even if the first target has no steps', () => {
    const [first, second] = action.targets!
    const targets = [{ ...first, steps: [] }, second]
    const { getByRole } = render(
      <ProgressViewerTable action={{ ...action, targets }} />
    )

    fireEvent.click(getByRole('button', { name: /STEPS/ }))
    expect(getByRole('row', { name: /Second target step/ })).toHaveClass(
      'indented'
    )
  })

  it('keeps pending targets and steps pending when another step fails', () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    const [first, second] = action.targets!
    const [failed, waiting] = first.steps!
    const pending = {
      status: SdkModels.ActionStatus.Pending,
      status_human_readable: 'Pending',
      status_reason_human_readable: 'Waiting for a worker',
    }
    const targets = [
      {
        ...first,
        steps: [
          { ...failed, status_reason_human_readable: 'Connection lost' },
          { ...waiting, ...pending, name: 'Waiting step' },
        ],
      },
      { ...second, ...pending },
    ]
    const { getByRole } = render(
      <ProgressViewerTable action={{ ...action, targets }} />
    )

    const failedRow = within(getByRole('row', { name: /Failed step/ }))
    expect(failedRow.getByText('Failed')).toBeInTheDocument()
    expect(failedRow.getByLabelText('Connection lost')).toBeInTheDocument()
    for (const name of [/Waiting step/, /server-2/]) {
      const row = within(getByRole('row', { name }))
      expect(row.getByText('Pending')).toBeInTheDocument()
      expect(row.getByLabelText('Waiting for a worker')).toBeInTheDocument()
    }
  })

  it.each([
    { scenario: 'no steps', steps: [] },
    {
      scenario: 'no target ID',
      steps: [{ ...action.targets![0].steps![0], action_target_id: 0 }],
    },
    {
      scenario: 'no step order',
      steps: [{ ...action.targets![0].steps![0], order: 0 }],
    },
  ])(
    'omits the log control and panel for a finished target with $scenario',
    ({ steps }) => {
      const targets = [{ ...action.targets![0], total_steps: 1, steps }]
      const { getAllByRole, queryByRole } = render(
        <ProgressViewerTable action={{ ...action, targets }} />
      )

      expect(queryByRole('button', { name: /LOG/ })).toBeNull()
      expect(getAllByRole('row')).toHaveLength(2)
      expect(mockUseLog).not.toHaveBeenCalled()
      expect(preloadActionLog).not.toHaveBeenCalled()
    }
  )

  it('shows target and step timestamps in the last column, falling back to creation time', () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    const { getAllByRole, getByRole } = render(
      <ProgressViewerTable action={action} />
    )

    expect(getAllByRole('columnheader').at(-1)).toHaveTextContent('Timestamp')
    expect(
      getByRole('row', { name: /server-1/ }).lastElementChild
    ).toHaveTextContent('December 09, 2026, 18:17:00')
    expect(
      getByRole('row', { name: /Failed step/ }).lastElementChild
    ).toHaveTextContent('December 09, 2026, 18:18:00')
  })

  it('stops showing loading when the log request finishes with no output', () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    mockUseLog.mockReturnValue({ isLoading: true })
    const { getByTestId, rerender } = render(
      <ProgressViewerTable action={action} />
    )
    expect(getByTestId('action-log')).toHaveTextContent('Loading...')

    mockUseLog.mockReturnValue({
      isLoading: false,
      data: { step: { output: null } },
    })
    rerender(<ProgressViewerTable action={action} />)
    expect(getByTestId('action-log')).toBeEmptyDOMElement()
  })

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

  it('toggles a nested step log from the row or its LOG button', () => {
    mockShouldExpandLogsByDefault.mockReturnValue(false)
    const { getAllByRole, getByText, getByTestId, queryByTestId } = render(
      <ProgressViewerTable action={action} />
    )

    fireEvent.click(getAllByRole('button', { name: /STEPS/ })[0])
    fireEvent.click(getByText('Completed step'))
    expect(mockUseLog).toHaveBeenCalledWith(1, 10, 2)
    fireEvent.click(getByTestId('action-log'))
    expect(getByTestId('action-log')).toBeInTheDocument()

    fireEvent.click(getByText('Completed step'))
    expect(queryByTestId('action-log')).toBeNull()
    fireEvent.click(getAllByRole('button', { name: /LOG/ })[1])
    expect(getByTestId('action-log')).toBeInTheDocument()
  })

  it('allows collapsing a single-step log that opens by default', async () => {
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
          total_steps: 1,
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

    fireEvent.click(within(body).getByText('server-1'))
    expect(within(body).getByTestId('action-log')).toBeInTheDocument()
    fireEvent.click(logButton.closest('tr')!)
    expect(within(body).queryByTestId('action-log')).toBeNull()
  })

  it('shows steps added after the action page is opened', async () => {
    const firstTarget = action.targets?.[0]
    const firstStep = firstTarget?.steps?.[0]
    const secondStep = firstTarget?.steps?.[1]
    const thirdStep = action.targets?.[1]?.steps?.[1]
    if (!firstTarget || !firstStep || !secondStep || !thirdStep) {
      throw new Error(
        'Expected the action fixture to include three target steps'
      )
    }

    const pendingAction = {
      ...action,
      status: SdkModels.ActionStatus.Pending,
      targets: [
        {
          ...firstTarget,
          status: SdkModels.ActionStatus.Pending,
          steps: [firstStep],
        },
      ],
    } as unknown as SdkModels.Action

    // The target starts collapsed and becomes expanded by default once it runs
    mockShouldExpandLogsByDefault
      .mockReturnValueOnce(false)
      .mockReturnValue(true)

    const { container, rerender } = render(
      <ProgressViewerTable action={pendingAction} />
    )
    const body = container.querySelector('tbody') as HTMLElement

    expect(within(body).getByText('server-1')).toBeInTheDocument()
    expect(within(body).queryByText('Failed step')).toBeNull()

    const multiStepAction = {
      ...pendingAction,
      status: SdkModels.ActionStatus.InProgress,
      targets: [
        {
          ...firstTarget,
          status: SdkModels.ActionStatus.InProgress,
          steps: [firstStep, secondStep, thirdStep],
        },
      ],
    } as unknown as SdkModels.Action

    rerender(<ProgressViewerTable action={multiStepAction} />)

    await waitFor(() => {
      expect(
        within(body).getByText(String(secondStep.name))
      ).toBeInTheDocument()
      expect(within(body).getByText(String(thirdStep.name))).toBeInTheDocument()
    })
  })

  it('opens the log when a step fails after the action page is opened', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(true)
    const firstTarget = action.targets?.[0]
    const firstStep = firstTarget?.steps?.[0]
    const secondStep = firstTarget?.steps?.[1]
    if (!firstTarget || !firstStep || !secondStep) {
      throw new Error('Expected the action fixture to include two target steps')
    }

    const runningAction = {
      ...action,
      status: SdkModels.ActionStatus.InProgress,
      targets: [
        {
          ...firstTarget,
          status: SdkModels.ActionStatus.InProgress,
          steps: [
            { ...firstStep, status: SdkModels.ActionStatus.InProgress },
            secondStep,
          ],
        },
      ],
    } as unknown as SdkModels.Action

    const { container, rerender } = render(
      <ProgressViewerTable action={runningAction} />
    )
    const body = container.querySelector('tbody') as HTMLElement

    expect(within(body).queryByTestId('action-log')).toBeNull()

    const failedAction = {
      ...runningAction,
      status: SdkModels.ActionStatus.Failed,
      targets: [
        {
          ...firstTarget,
          status: SdkModels.ActionStatus.Failed,
          steps: [
            { ...firstStep, status: SdkModels.ActionStatus.Failed },
            secondStep,
          ],
        },
      ],
    } as unknown as SdkModels.Action

    rerender(<ProgressViewerTable action={failedAction} />)

    await waitFor(() => {
      expect(within(body).getByTestId('action-log')).toBeInTheDocument()
    })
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
          total_steps: 1,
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

  it('keeps a manual row choice when polling adds a default elsewhere', async () => {
    mockShouldExpandLogsByDefault.mockImplementation(
      ({ targetStatus }: { targetStatus?: SdkModels.ActionStatus }) =>
        targetStatus === SdkModels.ActionStatus.InProgress
    )

    const firstTarget = action.targets?.[0]
    const secondTarget = action.targets?.[1]
    if (!firstTarget || !secondTarget) {
      throw new Error('Expected the action fixture to include two targets')
    }

    const pendingAction = {
      ...action,
      status: SdkModels.ActionStatus.Pending,
      targets: [
        { ...firstTarget, status: SdkModels.ActionStatus.Waiting },
        { ...secondTarget, status: SdkModels.ActionStatus.Pending },
      ],
    } as unknown as SdkModels.Action

    const { container, rerender } = render(
      <ProgressViewerTable action={pendingAction} />
    )
    const body = container.querySelector('tbody') as HTMLElement
    const firstTargetRow = within(body)
      .getByText('server-1')
      .closest('tr') as HTMLElement

    fireEvent.click(
      within(firstTargetRow).getByRole('button', { name: /STEPS/ })
    )
    await waitFor(() => {
      expect(within(body).getByText('Failed step')).toBeInTheDocument()
    })

    const expandedTargetRow = within(body)
      .getByText('server-1')
      .closest('tr') as HTMLElement
    fireEvent.click(
      within(expandedTargetRow).getByRole('button', { name: /STEPS/ })
    )
    await waitFor(() => {
      expect(within(body).queryByText('Failed step')).toBeNull()
    })

    const polledAction = {
      ...pendingAction,
      targets: [
        { ...firstTarget, status: SdkModels.ActionStatus.Waiting },
        { ...secondTarget, status: SdkModels.ActionStatus.InProgress },
      ],
    } as unknown as SdkModels.Action

    rerender(<ProgressViewerTable action={polledAction} />)

    await waitFor(() => {
      expect(within(body).getByText('Second target step')).toBeInTheDocument()
      expect(within(body).queryByText('Failed step')).toBeNull()
    })
  })

  it('loads each open LOG panel independently', async () => {
    mockShouldExpandLogsByDefault.mockReturnValue(false)
    const logResponses = new Map<string, MockLogData>()
    mockUseLog.mockImplementation(
      (_actionId: unknown, targetId: unknown, order: unknown) =>
        logResponses.get(`${targetId}-${order}`) ?? { data: undefined }
    )
    const { container, rerender } = render(
      <ProgressViewerTable action={action} />
    )
    const body = container.querySelector('tbody') as HTMLElement

    within(body)
      .getAllByRole('button', { name: /STEPS/ })
      .forEach((stepsButton) => fireEvent.click(stepsButton))

    fireEvent.click(within(body).getAllByRole('button', { name: /LOG/ })[0])
    fireEvent.click(within(body).getAllByRole('button', { name: /LOG/ })[1])

    logResponses.set('10-1', {
      data: { step: { output: 'first panel log' } },
    })
    rerender(<ProgressViewerTable action={action} />)

    expect(within(body).getByText('first panel log')).toBeInTheDocument()
    expect(within(body).queryByText('second panel log')).toBeNull()

    logResponses.set('10-2', {
      data: { step: { output: 'second panel log' } },
    })
    rerender(<ProgressViewerTable action={action} />)

    expect(within(body).getByText('first panel log')).toBeInTheDocument()
    expect(within(body).getByText('second panel log')).toBeInTheDocument()
  })
})
