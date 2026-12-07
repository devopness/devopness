import { FormProvider, useForm } from 'react-hook-form-v7'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from 'tests-utils/custom-render'
import { useStaticApplications } from '@hooks/static'

import { StackStep } from './StackStep'

jest.mock('@hooks/static', () => ({
  useStaticApplications: jest.fn(),
}))

const mockedUseStaticApplications =
  useStaticApplications as jest.MockedFunction<typeof useStaticApplications>

function buildApplicationMock() {
  return {
    programming_language: 'docker',
    framework: 'none',
  } as any
}

function StackStepWrapper() {
  const methods = useForm({
    defaultValues: {},
  })

  return (
    <FormProvider {...methods}>
      <StackStep application={buildApplicationMock()} />
    </FormProvider>
  )
}

describe('StackStep', () => {
  beforeEach(() => {
    mockedUseStaticApplications.mockReturnValue({
      data: {
        language_runtimes: [
          {
            name: 'docker',
            name_human_readable: 'Docker',
            frameworks: [
              {
                name: 'none',
                name_human_readable: 'Docker',
              },
              {
                name: 'compose',
                name_human_readable: 'Docker Compose',
              },
            ],
          },
        ],
      } as any,
      isError: false,
      isLoading: false,
      isValidating: false,
    })
  })

  it('keeps the edit-mode stack selection registered in the form', async () => {
    let methods: ReturnType<typeof useForm> | undefined

    const Wrapper = () => {
      methods = useForm({
        defaultValues: {},
      })

      return (
        <FormProvider {...methods}>
          <StackStep application={buildApplicationMock()} />
        </FormProvider>
      )
    }

    render(<Wrapper />)

    await waitFor(() => {
      expect(methods?.getValues('stack_selection')).toBe('docker:none')
    })

    await act(async () => {
      methods?.trigger('stack_selection')
    })

    expect(methods?.formState.errors.stack_selection).toBeUndefined()
  })

  it('allows changing the stack after enabling edit mode', async () => {
    let methods: ReturnType<typeof useForm> | undefined

    const Wrapper = () => {
      methods = useForm({
        defaultValues: {},
      })

      return (
        <FormProvider {...methods}>
          <StackStep application={buildApplicationMock()} />
        </FormProvider>
      )
    }

    render(<Wrapper />)

    await waitFor(() => {
      expect(screen.getByLabelText('Edit stack selection')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByLabelText('Edit stack selection'))

    await waitFor(() => {
      expect(screen.getByText('Docker Compose')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByText('Docker Compose'))

    await waitFor(() => {
      expect(methods?.getValues('stack_selection')).toBe('docker:compose')
    })
  })
})
