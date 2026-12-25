import { fireEvent, screen } from '@testing-library/react'
import { SdkModels } from '@devopness/sdk-js'
import { render } from 'tests-utils/custom-render'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { useStaticCredential } from '@hooks/static'
import { Analytics } from 'src/helpers/Analytics'
import { useProject } from 'src/services/hooks/project'
import { useServers } from 'src/services/hooks/servers'

import { ServerForm } from '.'
import type { FormData } from '.'

const submitFormData = {
  credential_provider: {
    label: 'AWS',
    value: 'aws',
  },
  cloud_service: {
    label: 'EC2',
    value: SdkModels.ServerCloudServiceCode.AwsEc2,
  },
  server_os: {
    label: 'Linux',
    value: 'linux',
  },
  os_version_code: {
    label: 'Ubuntu 22.04',
    value: SdkModels.CloudOsVersionCode.Ubuntu2204,
  },
  name: 'Test server',
  instance: {
    label: 't3.micro',
    value: 't3.micro',
  },
  region: {
    label: 'US East (N. Virginia)',
    value: 'us-east-1',
  },
  network: null,
  subnet: null,
  ip_address: '10.0.0.1',
  ssh_port: 22,
  storage_size: 20,
} satisfies FormData

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

jest.mock('@hooks/static', () => ({
  useStaticCredential: jest.fn(),
}))

jest.mock('src/helpers/Analytics', () => ({
  Analytics: {
    trackActionEvent: jest.fn(),
  },
}))

jest.mock('src/services/hooks/project', () => ({
  __esModule: true,
  useProject: jest.fn(),
}))

jest.mock('src/services/hooks/servers', () => ({
  useServers: jest.fn(),
}))

jest.mock('@devopness/ui-react', () => {
  const actual = jest.requireActual('@devopness/ui-react')

  function MultiStepForm({ onCancel, onSubmit }: any) {
    return (
      <>
        <button
          type="button"
          onClick={onSubmit ? () => onSubmit(submitFormData) : undefined}
        >
          submit
        </button>
        <button
          type="button"
          onClick={onCancel}
        >
          cancel
        </button>
      </>
    )
  }

  return {
    ...actual,
    MultiStepForm,
  }
})

const mockUseLocation = useLocation as jest.MockedFunction<typeof useLocation>
const mockUseNavigate = useNavigate as jest.MockedFunction<typeof useNavigate>
const mockUseProject = useProject as jest.MockedFunction<typeof useProject>
const mockUseServers = useServers as jest.MockedFunction<typeof useServers>
const mockUseStaticCredential = useStaticCredential as jest.MockedFunction<
  typeof useStaticCredential
>
const mockTrackActionEvent = Analytics.trackActionEvent as jest.MockedFunction<
  typeof Analytics.trackActionEvent
>

describe('ServerForm', () => {
  const navigate = jest.fn()
  const add = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseNavigate.mockReturnValue(navigate)
    mockUseLocation.mockReturnValue({
      pathname: '/projects/1/environments/2/servers/add',
      search: { returnTo: '/projects/1/environments/2/subnets/3' },
    } as ReturnType<typeof useLocation>)
    mockUseProject.mockReturnValue({
      data: { organization: { url_slug: 'devopness' } },
      isLoading: false,
    } as ReturnType<typeof useProject>)
    mockUseStaticCredential.mockReturnValue({
      data: { supported_providers: [] },
      isLoading: false,
      isError: false,
      isValidating: false,
    } as unknown as ReturnType<typeof useStaticCredential>)
    mockUseServers.mockReturnValue({
      add,
      convertToHostname: (name: string) =>
        name.toLowerCase().replace(/\s+/g, '-'),
      data: [],
      error: undefined,
      isError: false,
      isLoading: false,
      isSubmitting: false,
      isValidating: false,
      pageCount: 0,
    } as ReturnType<typeof useServers>)
  })

  it('returns to the source page when cancel is clicked', () => {
    render(
      <ServerForm
        environmentId={2}
        projectId={1}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'cancel' }))

    expect(navigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/subnets/3',
    })
  })

  it('returns to the servers list when cancel is clicked without returnTo', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/projects/1/environments/2/servers/add',
      search: {},
    } as ReturnType<typeof useLocation>)

    render(
      <ServerForm
        environmentId={2}
        projectId={1}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'cancel' }))

    expect(navigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/servers',
    })
  })

  it('returns to the source page after a successful add', () => {
    add.mockImplementation((_data, onSuccess) => {
      onSuccess?.({
        data: {
          id: 9,
          provider_name_human_readable: 'AWS',
        },
        actionId: 123,
      } as never)
    })

    render(
      <ServerForm
        environmentId={2}
        projectId={1}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'submit' }))

    expect(mockTrackActionEvent).toHaveBeenCalledWith('Resource Operation', {
      id: 9,
      name: 'server',
      operation: 'create',
      provider_name: 'AWS',
    })
    expect(navigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/subnets/3',
    })
  })

  it('navigates to the connect page after a successful add without returnTo', () => {
    mockUseLocation.mockReturnValue({
      pathname: '/projects/1/environments/2/servers/add',
      search: {},
    } as ReturnType<typeof useLocation>)
    add.mockImplementation((_data, onSuccess) => {
      onSuccess?.({
        data: {
          id: 9,
          provider_name_human_readable: 'AWS',
        },
        actionId: undefined,
      } as never)
    })

    render(
      <ServerForm
        environmentId={2}
        projectId={1}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'submit' }))

    expect(navigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/servers/9/connect',
    })
  })
})
