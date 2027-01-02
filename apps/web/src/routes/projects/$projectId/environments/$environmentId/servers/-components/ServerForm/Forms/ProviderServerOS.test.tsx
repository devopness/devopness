import { SdkModels } from '@devopness/sdk-js'
import { FormProvider, useForm } from 'react-hook-form'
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
  useEnvironmentCredentialSettings: () => ({}),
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

const onSubmit = jest.fn()

function TestForm() {
  const formMethods = useForm<FormData>({
    mode: 'onBlur',
    defaultValues: {
      server_os: { label: 'Ubuntu', value: 'ubuntu' },
      os_version_code: {
        label: '24.04',
        value: SdkModels.CloudOsVersionCode.Ubuntu2404,
      },
    },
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

  it('keeps a name typed before the project and environment load', async () => {
    mockLoading()
    const { rerender, user } = render(<TestForm />)
    await user.type(screen.getByRole('textbox'), 'my-server')

    mockLoaded()
    rerender(<TestForm />)
    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('my-server'))
  })
})
