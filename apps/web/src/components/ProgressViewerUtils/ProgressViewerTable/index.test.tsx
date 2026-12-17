import { SdkModels } from '@devopness/sdk-js'
import { preloadActionLog, useLog } from 'src/services/hooks/log'
import { render, screen, within } from 'tests-utils/custom-render'

import { ProgressViewerTable } from '.'

jest.mock('src/services/hooks/log')

jest.mock('./ProgressViewerDrawer', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('src/utils/LoggerUtils', () => ({
  __esModule: true,
  default: ({ text }: { text?: string }) => <pre>{text ?? 'Loading...'}</pre>,
}))

const { Completed, Failed, InProgress, Skipped } = SdkModels.ActionStatus
const timestamp = '2026-12-09T18:17:00Z'

const makeStep = (
  targetId: number,
  order: number,
  name: string,
  status: SdkModels.ActionStatus = Completed
) => ({
  id: order,
  action_target_id: targetId,
  order,
  name,
  status,
  status_human_readable: status === Failed ? 'Failed' : 'Completed',
  started_at: timestamp,
  completed_at: '2026-12-09T18:18:00Z',
})

const makeTarget = (id: number, ...steps: ReturnType<typeof makeStep>[]) => ({
  id,
  resource_type: 'server',
  resource_id: id + 100,
  resource_data: { hostname: `server-${id}` },
  status: Completed,
  status_human_readable: 'Completed',
  total_steps: steps.length,
  steps,
})

const makeAction = (...targets: ReturnType<typeof makeTarget>[]) =>
  ({
    id: 1,
    status: Completed,
    resource: { id: 110 },
    project: { id: 1 },
    children: [],
    parent: null,
    targets,
  }) as unknown as SdkModels.Action

const mockUseLog = jest.mocked(useLog)

describe('ProgressViewerTable', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseLog.mockImplementation(
      (_actionId, targetId, order) =>
        ({
          data: {
            step: { output: `Output for target ${targetId}, step ${order}` },
          },
          isLoading: false,
        }) as ReturnType<typeof useLog>
    )
  })

  it('shows the timestamp, title, status and duration of a single-step event', () => {
    render(
      <ProgressViewerTable
        action={makeAction(makeTarget(10, makeStep(10, 1, 'Deploy')))}
      />
    )

    const row = screen.getByRole('row', { name: /Deploy.*Completed/ })
    expect(
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent)
    ).toEqual([
      'December 09, 2026, 18:17:00',
      'Deploy · server-10',
      'Completed',
      '01:00',
      'LOG',
    ])
  })

  it('lets users close and reopen a log that was expanded by default', async () => {
    const { user } = render(
      <ProgressViewerTable
        action={makeAction(makeTarget(10, makeStep(10, 1, 'Deploy')))}
      />
    )
    const toggle = screen.getByRole('button', {
      name: 'Toggle logs for Deploy',
    })
    const row = toggle.closest('tr')

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(row?.nextElementSibling).toHaveTextContent(
      'Output for target 10, step 1'
    )
    expect(mockUseLog).toHaveBeenCalledWith(1, 10, 1)

    toggle.focus()
    await user.keyboard('{Enter}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Output for target 10, step 1')).toBeNull()

    await user.keyboard(' ')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Output for target 10, step 1')).toBeVisible()
  })

  it('keeps open logs independent across steps and targets', async () => {
    const { user } = render(
      <ProgressViewerTable
        action={makeAction(
          makeTarget(10, makeStep(10, 1, 'Prepare'), makeStep(10, 2, 'Deploy')),
          makeTarget(20, makeStep(20, 1, 'Verify'))
        )}
      />
    )

    expect(screen.queryByRole('button', { name: /STEPS/ })).toBeNull()
    expect(screen.getAllByRole('row')).toHaveLength(4)
    await user.click(screen.getByText('server-20'))
    const prepare = screen.getByRole('button', {
      name: 'Toggle logs for Prepare',
    })
    const deploy = screen.getByRole('button', {
      name: 'Toggle logs for Deploy',
    })
    const verify = screen.getByRole('button', {
      name: 'Toggle logs for Verify',
    })
    expect(mockUseLog).not.toHaveBeenCalled()

    await user.click(prepare)
    await user.click(deploy)
    await user.click(verify)

    expect(prepare.closest('tr')?.nextElementSibling).toHaveTextContent(
      'Output for target 10, step 1'
    )
    expect(deploy.closest('tr')?.nextElementSibling).toHaveTextContent(
      'Output for target 10, step 2'
    )
    expect(verify.closest('tr')?.nextElementSibling).toHaveTextContent(
      'Output for target 20, step 1'
    )

    await user.click(prepare)
    expect(screen.queryByText('Output for target 10, step 1')).toBeNull()
    expect(screen.getByText('Output for target 10, step 2')).toBeVisible()
    expect(screen.getByText('Output for target 20, step 1')).toBeVisible()

    await user.click(screen.getByText('Output for target 20, step 1'))
    expect(screen.getByText('Output for target 20, step 1')).toBeVisible()
  })

  it('shows each server event directly and toggles its log from the row', async () => {
    const { user } = render(
      <ProgressViewerTable
        action={makeAction(
          makeTarget(10, makeStep(10, 1, 'Prepare'), makeStep(10, 2, 'Deploy'))
        )}
      />
    )

    expect(screen.getAllByRole('row')).toHaveLength(3)
    expect(screen.queryByText('server-10')).toBeNull()
    const row = screen.getByRole('row', { name: /Prepare/ })
    const toggle = within(row).getByRole('button')
    expect(within(toggle).getByLabelText('arrowDown icon')).toBeInTheDocument()
    await user.click(within(row).getByText('Prepare'))
    expect(within(toggle).getByLabelText('arrowUp icon')).toBeInTheDocument()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Output for target 10, step 1')).toBeVisible()

    await user.click(row)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Output for target 10, step 1')).toBeNull()
  })

  it('shows new steps and opens failed logs without resetting manual toggles on polling', async () => {
    const prepare = makeStep(10, 1, 'Prepare')
    const running = makeStep(10, 2, 'Deploy', InProgress)
    const { user, rerender } = render(
      <ProgressViewerTable
        action={makeAction(makeTarget(10, prepare, running))}
      />
    )
    await user.click(screen.getByText('Prepare'))
    expect(screen.queryByText('Output for target 10, step 2')).toBeNull()

    const updated = makeTarget(
      10,
      prepare,
      makeStep(10, 2, 'Deploy', Failed),
      makeStep(10, 3, 'Cleanup')
    )
    rerender(<ProgressViewerTable action={makeAction(updated)} />)
    expect(screen.getByText('Cleanup')).toBeVisible()
    expect(screen.getByText('Output for target 10, step 1')).toBeVisible()
    expect(screen.getByText('Output for target 10, step 2')).toBeVisible()

    await user.click(screen.getByText('Deploy'))
    rerender(<ProgressViewerTable action={makeAction(updated)} />)
    expect(screen.queryByText('Output for target 10, step 2')).toBeNull()
  })

  it('preloads closed single-step and failed logs when the action finishes', () => {
    const action = makeAction(
      makeTarget(
        10,
        makeStep(10, 1, 'Prepare'),
        makeStep(10, 2, 'Deploy', Failed)
      ),
      makeTarget(20, makeStep(20, 1, 'Verify'))
    )
    const { rerender } = render(
      <ProgressViewerTable action={{ ...action, status: InProgress }} />
    )
    expect(preloadActionLog).not.toHaveBeenCalled()
    rerender(<ProgressViewerTable action={action} />)
    expect(preloadActionLog).toHaveBeenCalledTimes(2)
    expect(preloadActionLog).toHaveBeenCalledWith(1, 10, 2)
    expect(preloadActionLog).toHaveBeenCalledWith(1, 20, 1)
    expect(mockUseLog).not.toHaveBeenCalled()
  })

  it('initially opens a failed step log for a single target', () => {
    render(
      <ProgressViewerTable
        action={makeAction(
          makeTarget(
            10,
            makeStep(10, 1, 'Prepare'),
            makeStep(10, 2, 'Deploy', Failed)
          )
        )}
      />
    )

    expect(
      screen.getByRole('button', { name: 'Toggle logs for Prepare' })
    ).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.getByRole('button', { name: 'Toggle logs for Deploy' })
    ).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Output for target 10, step 2')).toBeVisible()
  })

  it.each([InProgress, Skipped])(
    'keeps the log control disabled for a %s step',
    async (status) => {
      const { user } = render(
        <ProgressViewerTable
          action={makeAction(makeTarget(10, makeStep(10, 1, 'Deploy', status)))}
        />
      )

      const toggle = screen.getByRole('button', {
        name: 'Toggle logs for Deploy',
      })
      expect(toggle).toBeDisabled()
      if (status === InProgress)
        await user.click(screen.getByRole('row', { name: /Deploy/ }))
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(mockUseLog).not.toHaveBeenCalled()
    }
  )

  it('omits the log control for a target without steps', () => {
    render(<ProgressViewerTable action={makeAction(makeTarget(10))} />)

    expect(screen.queryByRole('button', { name: /Toggle logs/ })).toBeNull()
    expect(mockUseLog).not.toHaveBeenCalled()
  })
})
