import type { SdkModels } from '@devopness/sdk-js'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import { ApplicationForm } from '.'

const mockUpdate = jest.fn()
const mockUseApplication = jest.fn()

const mockStaticApplications = {
  data: {
    templates: [],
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
        ],
      },
    ],
  },
  isLoading: false,
}
const mockCredentials = {
  data: [{ id: 5, name: 'gh' }],
  isLoading: false,
  isValidating: false,
}
const mockRepositories = {
  data: [],
  isLoading: false,
}

jest.mock('@hooks/static', () => ({
  useStaticApplications: () => mockStaticApplications,
}))
jest.mock('src/services/hooks/application', () => ({
  __esModule: true,
  default: () => mockUseApplication(),
}))
jest.mock('src/services/hooks/project', () => ({
  useProject: () => ({ data: undefined }),
}))
jest.mock('src/services/hooks/applications/applyTemplate', () => ({
  useApplyApplicationTemplate: () => ({ apply: jest.fn(), isApplying: false }),
}))
jest.mock('src/hooks/useUserPermissions', () => ({
  useUserPermissions: () => ({ isUserAllowedTo: () => true, isLoading: false }),
}))
jest.mock('src/hooks/notification', () => ({
  useNotifications: () => ({ triggerNotification: jest.fn() }),
}))
jest.mock('src/services/hooks/credentials', () => ({
  useCredential: () => ({ data: undefined, isLoading: false }),
  useCredentialEnvironmentLink: () => mockCredentials,
}))
jest.mock('src/services/hooks/repositoriesBySourceProvider', () => ({
  useRepositoriesByCredential: () => mockRepositories,
}))
jest.mock('src/services/hooks/repository', () => ({
  useRepository: () => ({}),
}))
jest.mock('src/services/hooks/static/credentials', () => ({
  useStaticCredential: () => ({ data: undefined, isLoading: false }),
}))
jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useLocation: () => ({ pathname: '/' }),
  useNavigate: () => jest.fn(),
}))

async function openBuildAndDeployStep(
  overrides: Partial<SdkModels.Application> = {}
) {
  mockUseApplication.mockReturnValue({
    data: {
      id: 9,
      name: 'my-app',
      repository: 'acme/my-app',
      programming_language: 'nodejs',
      framework: 'none',
      engine_version: '18.x',
      default_branch: 'main',
      deployments_keep: 3,
      root_directory: '/',
      build_command: 'npm run build:prod',
      install_dependencies_command: 'npm ci --omit=dev',
      credential: {
        id: 5,
        name: 'gh',
        provider: { code: 'github', code_human_readable: 'GitHub' },
      },
      ...overrides,
    },
    create: jest.fn(),
    update: mockUpdate,
    isLoading: false,
    isSubmitting: false,
  })

  const { user } = render(
    <ApplicationForm
      projectId={1}
      environmentId={2}
      applicationId={9}
      mode="edit"
    />
  )

  await user.click(await screen.findByRole('button', { name: /next/i }))
  await user.click(await screen.findByRole('button', { name: /next/i }))
  await screen.findByText('Define build configuration')

  const save = async () => {
    await user.click(screen.getByRole('button', { name: /confirm/i }))
    await waitFor(() => expect(mockUpdate).toHaveBeenCalledTimes(1))

    return mockUpdate.mock.calls[0][0]
  }

  return { user, save }
}

describe('ApplicationForm', () => {
  describe('when editing an application without changing its stack', () => {
    it.each(['18.x', '16.x'])(
      'keeps the saved version %s',
      async (engineVersion) => {
        const { save } = await openBuildAndDeployStep({
          engine_version: engineVersion,
        })

        expect(await save()).toMatchObject({
          engine_version: engineVersion,
          build_command: 'npm run build:prod',
          install_dependencies_command: 'npm ci --omit=dev',
        })
      }
    )

    it('keeps empty commands empty', async () => {
      const { save } = await openBuildAndDeployStep({
        build_command: null,
        install_dependencies_command: null,
      })

      expect(await save()).toMatchObject({
        build_command: '',
        install_dependencies_command: '',
      })
    })

    it('lets the user clear a saved command', async () => {
      const { user, save } = await openBuildAndDeployStep()

      await user.clear(screen.getByDisplayValue('npm run build:prod'))

      expect(await save()).toMatchObject({
        build_command: null,
        install_dependencies_command: 'npm ci --omit=dev',
      })
    })
  })
})
