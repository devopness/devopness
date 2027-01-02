import { SdkModels } from '@devopness/sdk-js'
import { FormProvider, useForm } from 'react-hook-form'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { render, screen, waitFor } from 'tests-utils/custom-render'

import type { FormData } from '..'
import ProviderServerOS from './ProviderServerOS'

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useParams: () => ({ projectId: '1', environmentId: '2' }),
}))

jest.mock('src/services/hooks/credentials', () => ({
  useEnvironmentCredentialSettings: jest.fn(),
}))

jest.mock('src/services/hooks/environment', () => ({
  __esModule: true,
  default: jest.fn(),
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  default: jest.fn(),
}))

jest.mock('src/services/hooks/servers', () => ({
  useServers: () => ({
    convertToHostname: (name: string) =>
      name.toLowerCase().replace(/\s+/g, '-'),
  }),
}))

const mockUseEnvironmentCredentialSettings =
  useEnvironmentCredentialSettings as jest.MockedFunction<
    typeof useEnvironmentCredentialSettings
  >
const mockUseEnvironment = useEnvironment as jest.MockedFunction<
  typeof useEnvironment
>
const mockUseProject = useProject as jest.MockedFunction<typeof useProject>

const mockLoading = () => {
  mockUseProject.mockReturnValue({} as ReturnType<typeof useProject>)
  mockUseEnvironment.mockReturnValue({} as ReturnType<typeof useEnvironment>)
}

const mockLoaded = () => {
  mockUseProject.mockReturnValue({
    data: { name: 'Shop' },
  } as ReturnType<typeof useProject>)
  mockUseEnvironment.mockReturnValue({
    data: { name: 'Production' },
  } as ReturnType<typeof useEnvironment>)
}

const mockOperatingSystems = () => {
  mockUseEnvironmentCredentialSettings.mockReturnValue({
    credentialCloudService: {
      name: 'EC2',
      code: 'aws-ec2',
      resource_types: [
        {
          devopness_resource_type: 'server',
          os: [
            {
              code: 'ubuntu',
              name: 'Ubuntu',
              supported_versions: [
                {
                  name: '24.04',
                  os_version_code: SdkModels.CloudOsVersionCode.Ubuntu2404,
                },
              ],
            },
            { code: 'debian', name: 'Debian', supported_versions: [] },
          ],
        },
      ],
    },
  } as unknown as ReturnType<typeof useEnvironmentCredentialSettings>)
}

const onSubmit = jest.fn()

const SELECTED_OS: Partial<FormData> = {
  server_os: { label: 'Ubuntu', value: 'ubuntu' },
  os_version_code: {
    label: '24.04',
    value: SdkModels.CloudOsVersionCode.Ubuntu2404,
  },
}

function TestForm({ defaultValues = SELECTED_OS }) {
  const formMethods = useForm<FormData>({
    mode: 'onBlur',
    defaultValues,
  })

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit((data) => onSubmit(data.name))}>
        <ProviderServerOS />
        <button type="submit">Confirm</button>
      </form>
    </FormProvider>
  )
}

describe('ProviderServerOS', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseEnvironmentCredentialSettings.mockReturnValue(
      {} as ReturnType<typeof useEnvironmentCredentialSettings>
    )
  })

  it('submits the suggested name when the project and environment are already loaded', async () => {
    mockLoaded()
    const { user } = render(<TestForm />)

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.stringMatching(/^Shop Production \S+$/)
      )
    )
  })

  it('submits the suggested name when the project and environment load after the form is shown', async () => {
    mockLoading()
    const { rerender, user } = render(<TestForm />)

    mockLoaded()
    rerender(<TestForm />)

    expect(screen.getByRole<HTMLInputElement>('textbox').value).toMatch(
      /^Shop Production \S+$/
    )

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.stringMatching(/^Shop Production \S+$/)
      )
    )
    expect(screen.getByText(/^shop-production-\S+$/)).toBeInTheDocument()
  })

  it('clears the required error when the suggested name loads after the empty field loses focus', async () => {
    mockLoading()
    const { rerender, user } = render(<TestForm />)
    await user.click(screen.getByRole('textbox'))
    await user.tab()
    expect(
      await screen.findByText('This field is required!')
    ).toBeInTheDocument()

    mockLoaded()
    rerender(<TestForm />)

    expect(screen.getByRole<HTMLInputElement>('textbox').value).toMatch(
      /^Shop Production \S+$/
    )
    await waitFor(() =>
      expect(
        screen.queryByText('This field is required!')
      ).not.toBeInTheDocument()
    )
  })

  it('keeps a name typed before the project and environment load', async () => {
    mockLoading()
    const { rerender, user } = render(<TestForm />)
    await user.type(screen.getByRole('textbox'), 'my-server')

    mockLoaded()
    rerender(<TestForm />)
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('my-server'))
  })

  it('clears the required error when choosing an OS fills the OS version', async () => {
    mockLoaded()
    mockOperatingSystems()
    const { user } = render(<TestForm defaultValues={{}} />)
    const [osSelect, osVersionSelect] = screen.getAllByRole('combobox')
    await user.click(osVersionSelect)
    await user.tab()
    expect(
      await screen.findByText('This field is required!')
    ).toBeInTheDocument()

    await user.click(osSelect)
    await user.click(await screen.findByText('Ubuntu'))

    expect(await screen.findByText('24.04')).toBeInTheDocument()
    await waitFor(() =>
      expect(
        screen.queryByText('This field is required!')
      ).not.toBeInTheDocument()
    )
  })
})
