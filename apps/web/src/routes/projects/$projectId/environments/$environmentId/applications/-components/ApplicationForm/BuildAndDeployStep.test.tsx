import type { SdkModels } from '@devopness/sdk-js'
import { useStaticApplications } from '@hooks/static'
import { FormProvider, useForm } from 'react-hook-form'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import { BuildAndDeployStep } from './BuildAndDeployStep'
import type { StackStepFormData } from './StackStep'

jest.mock('@hooks/static', () => ({
  useStaticApplications: jest.fn(),
}))

const mockedUseStaticApplications =
  useStaticApplications as jest.MockedFunction<typeof useStaticApplications>

const staticApplications = {
  language_runtimes: [
    {
      name: 'nodejs',
      name_human_readable: 'Node.js',
      engine_versions: [
        { version: '24.x' },
        { version: '22.x' },
        { version: '18.x' },
      ],
      frameworks: [
        {
          name: 'none',
          name_human_readable: 'Node.js',
          defaults: {
            root_directory: '/',
            commands: {
              build: ['npm run build'],
              dependencies: ['npm ci'],
            },
          },
        },
        {
          name: 'nextjs',
          name_human_readable: 'Next.js',
          defaults: {
            root_directory: '/',
            commands: {
              build: ['npx next build'],
              dependencies: ['npm ci'],
            },
          },
        },
      ],
    },
    {
      name: 'python',
      name_human_readable: 'Python',
      engine_versions: [{ version: '3.14' }, { version: '3.13' }],
      frameworks: [
        {
          name: 'none',
          name_human_readable: 'Python',
          defaults: {
            root_directory: '/',
            commands: {
              build: [],
              dependencies: ['pip install -r requirements.txt'],
            },
          },
        },
      ],
    },
  ],
}

function buildApplicationMock(
  overrides: Partial<SdkModels.Application> = {}
): SdkModels.Application {
  return {
    programming_language: 'nodejs',
    framework: 'none',
    engine_version: '18.x',
    root_directory: '/',
    build_command: 'npm run build:prod',
    install_dependencies_command: 'npm ci --omit=dev',
    ...overrides,
  } as SdkModels.Application
}

interface BuildAndDeployStepWrapperProps {
  application?: SdkModels.Application
  stackSelection: string
  onSubmit: (formData: BuildAndDeployFormData & StackStepFormData) => void
}

function BuildAndDeployStepWrapper({
  application,
  stackSelection,
  onSubmit,
}: BuildAndDeployStepWrapperProps) {
  const methods = useForm<BuildAndDeployFormData & StackStepFormData>({
    defaultValues: {
      stack_selection: stackSelection,
    },
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit((formData) => onSubmit(formData))}>
        <BuildAndDeployStep application={application} />
        <button type="submit">Save</button>
      </form>
    </FormProvider>
  )
}

function renderStep(props: Omit<BuildAndDeployStepWrapperProps, 'onSubmit'>) {
  const onSubmit = jest.fn()
  const { user } = render(
    <BuildAndDeployStepWrapper
      {...props}
      onSubmit={onSubmit}
    />
  )

  const save = async () => {
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))

    return onSubmit.mock.calls[0][0]
  }

  return { user, save }
}

describe('BuildAndDeployStep', () => {
  beforeEach(() => {
    mockedUseStaticApplications.mockReturnValue({
      data: staticApplications,
      isLoading: false,
    } as unknown as ReturnType<typeof useStaticApplications>)
  })

  describe('when editing an application without changing its stack', () => {
    it.each(['18.x', '16.x'])(
      'keeps the saved version %s',
      async (engineVersion) => {
        const { save } = renderStep({
          application: buildApplicationMock({ engine_version: engineVersion }),
          stackSelection: 'nodejs:none',
        })

        expect(await save()).toMatchObject({
          engine_version: { value: engineVersion },
          build_command: 'npm run build:prod',
          install_dependencies_command: 'npm ci --omit=dev',
        })
      }
    )

    it('keeps the saved version when the version list loads later', async () => {
      mockedUseStaticApplications.mockReturnValueOnce({
        data: undefined,
        isLoading: true,
      } as unknown as ReturnType<typeof useStaticApplications>)

      const { save } = renderStep({
        application: buildApplicationMock(),
        stackSelection: 'nodejs:none',
      })

      expect(await save()).toMatchObject({ engine_version: { value: '18.x' } })
    })

    it('keeps empty commands empty', async () => {
      const { save } = renderStep({
        application: buildApplicationMock({
          build_command: null,
          install_dependencies_command: null,
        }),
        stackSelection: 'nodejs:none',
      })

      expect(await save()).toMatchObject({
        build_command: '',
        install_dependencies_command: '',
      })
    })

    it('lets the user clear a saved command', async () => {
      const { user, save } = renderStep({
        application: buildApplicationMock(),
        stackSelection: 'nodejs:none',
      })

      await user.clear(screen.getByDisplayValue('npm run build:prod'))

      expect(await save()).toMatchObject({
        build_command: null,
        install_dependencies_command: 'npm ci --omit=dev',
      })
    })
  })

  describe('when editing an application and changing its stack', () => {
    it('keeps the saved version and fills empty commands for another framework of the same language', async () => {
      const { save } = renderStep({
        application: buildApplicationMock({ build_command: null }),
        stackSelection: 'nodejs:nextjs',
      })

      expect(await save()).toMatchObject({
        engine_version: { value: '18.x' },
        build_command: 'npx next build',
      })
    })

    it('selects the first version of the new language', async () => {
      const { save } = renderStep({
        application: buildApplicationMock(),
        stackSelection: 'python:none',
      })

      expect(await save()).toMatchObject({ engine_version: { value: '3.14' } })
    })
  })

  describe('when adding an application', () => {
    it('fills the first version and the framework default commands', async () => {
      const { save } = renderStep({ stackSelection: 'nodejs:none' })

      expect(await save()).toMatchObject({
        engine_version: { value: '24.x' },
        root_directory: '/',
        build_command: 'npm run build',
        install_dependencies_command: 'npm ci',
      })
    })
  })
})
