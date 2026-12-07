import type { ReactNode } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { render, screen } from 'tests-utils/custom-render'

import { PipelineStepForm } from './index'

const mockedUsePipelineStep = jest.fn()
const mockedUseNotifications = jest.fn()

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: jest.fn(),
}))

jest.mock('src/components/Forms', () => ({
  Container: ({ children }: { children: ReactNode }) => <>{children}</>,
  Loading: () => null,
  Steppers: ({
    onCancel,
    onSubmit,
  }: {
    onCancel: () => void
    onSubmit: (data: { name: string; command: string }) => void
  }) => (
    <>
      <button
        type="button"
        onClick={onCancel}
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={() =>
          onSubmit({
            name: 'Custom step',
            command: 'echo custom',
          })
        }
      >
        Confirm
      </button>
    </>
  ),
}))

jest.mock('./DetailsStep', () => ({
  DetailsStep: () => null,
}))

jest.mock('src/services/hooks/pipelineSteps', () => ({
  usePipelineStep: () => mockedUsePipelineStep(),
}))

jest.mock('src/hooks/notification', () => ({
  useNotifications: () => mockedUseNotifications(),
}))

describe('PipelineStepForm', () => {
  const pipelineDetailsUrl =
    '/projects/1051/environments/6454/applications/3316/pipelines/122082'

  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined)
    const navigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(navigate)

    mockedUsePipelineStep.mockReturnValue({
      data: {
        id: 143856,
        pipeline_id: 122082,
        run_as_user: 'devopness',
      },
      isLoading: false,
      isSubmitting: false,
      create: jest.fn(),
      update: jest.fn(
        (
          _payload: unknown,
          onSuccess?: (response: { data: unknown }) => void
        ) => {
          onSuccess?.({
            data: {},
          })
        }
      ),
    })

    mockedUseNotifications.mockReturnValue({
      triggerNotification: jest.fn(),
      notifyError: jest.fn(),
    })
  })

  it('returns to the steps hash when edit was opened from the steps tab', async () => {
    window.history.pushState(
      {},
      '',
      `${pipelineDetailsUrl}/steps/143856/edit?return-to-pipeline-steps=1`
    )

    const navigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(navigate)

    const { user } = render(
      <PipelineStepForm
        pipelineDetailsUrl={pipelineDetailsUrl}
        pipelineId={122082}
        pipelineStepId={143856}
        mode="edit"
      />
    )

    await user.click(screen.getByText('Cancel'))
    expect(navigate).toHaveBeenLastCalledWith({
      to: `${pipelineDetailsUrl}#steps`,
    })

    await user.click(screen.getByText('Confirm'))
    expect(navigate).toHaveBeenLastCalledWith({
      to: `${pipelineDetailsUrl}#steps`,
    })
  })

  it('keeps the current step details redirect when no return flag is present', async () => {
    window.history.pushState({}, '', `${pipelineDetailsUrl}/steps/143856/edit`)

    const navigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(navigate)

    const { user } = render(
      <PipelineStepForm
        pipelineDetailsUrl={pipelineDetailsUrl}
        pipelineId={122082}
        pipelineStepId={143856}
        mode="edit"
      />
    )

    await user.click(screen.getByText('Cancel'))
    expect(navigate).toHaveBeenLastCalledWith({
      to: `${pipelineDetailsUrl}/steps/143856`,
    })

    await user.click(screen.getByText('Confirm'))
    expect(navigate).toHaveBeenLastCalledWith({
      to: `${pipelineDetailsUrl}/steps/143856`,
    })
  })

  afterEach(() => {
    ;(console.warn as jest.Mock | undefined)?.mockRestore?.()
  })
})
