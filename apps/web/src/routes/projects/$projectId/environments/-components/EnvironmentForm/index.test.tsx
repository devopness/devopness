import type { ReactNode } from 'react'
import { render, screen } from 'tests-utils/custom-render'

import { EnvironmentForm } from '.'

const PROJECT_ONBOARDING_KEY = '@project_on_boarding'

const mockCreate = jest.fn()

// Render only a submit button so the tests exercise the form's own
// onboarding logic without loading the real multi-step UI.
jest.mock('@devopness/ui-react', () => ({
  ...jest.requireActual('@devopness/ui-react'),
  Container: ({ children }: { children: ReactNode }) => <>{children}</>,
  FormLoading: () => null,
  MultiStepForm: ({
    onSubmit,
  }: {
    onSubmit: (data: { name: string; type: { value: string } }) => void
  }) => (
    <button
      type="button"
      onClick={() =>
        onSubmit({
          name: 'Staging',
          type: {
            value: 'staging',
          },
        })
      }
    >
      Confirm
    </button>
  ),
}))

jest.mock('./DetailsStep', () => ({
  DetailsStep: () => null,
}))

jest.mock('src/services/hooks/environment', () => ({
  useEnvironment: () => ({
    data: undefined,
    create: mockCreate,
    update: jest.fn(),
    isLoading: false,
    isMutating: false,
  }),
}))

jest.mock('src/hooks/notification', () => ({
  useNotifications: () => ({
    triggerNotification: jest.fn(),
  }),
}))

jest.mock('src/helpers/Analytics', () => ({
  Analytics: {
    trackActionEvent: jest.fn(),
  },
}))

const renderAddForm = () =>
  render(
    <EnvironmentForm
      projectId={1}
      mode="add"
    />
  )

describe('EnvironmentForm - persisted project onboarding value', () => {
  beforeEach(() => {
    localStorage.clear()
    mockCreate.mockImplementation(
      (
        _payload: unknown,
        onSuccess: (response: { data: { id: number } }) => void
      ) => {
        onSuccess({
          data: {
            id: 42,
          },
        })
      }
    )
  })

  it.each([
    ['true', true],
    ['null', null],
    ['a number', 1],
  ])(
    'renders when the stored value is JSON %s instead of a string',
    (_description, storedValue) => {
      localStorage.setItem(PROJECT_ONBOARDING_KEY, JSON.stringify(storedValue))

      renderAddForm()

      expect(
        screen.getByRole('button', { name: 'Confirm' })
      ).toBeInTheDocument()
    }
  )

  it.each([
    ['the string "true"', 'true'],
    ['JSON true', true],
  ])(
    'ends onboarding after creating an environment when the stored value is %s',
    async (_description, storedValue) => {
      localStorage.setItem(PROJECT_ONBOARDING_KEY, JSON.stringify(storedValue))

      const { user } = renderAddForm()

      await user.click(screen.getByRole('button', { name: 'Confirm' }))

      expect(mockCreate).toHaveBeenCalledTimes(1)
      expect(localStorage.getItem(PROJECT_ONBOARDING_KEY)).toBe('"false"')
    }
  )

  it('keeps a JSON null stored value after creating an environment', async () => {
    localStorage.setItem(PROJECT_ONBOARDING_KEY, JSON.stringify(null))

    const { user } = renderAddForm()

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(localStorage.getItem(PROJECT_ONBOARDING_KEY)).toBe('null')
  })
})
