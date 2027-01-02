import { useNavigate } from '@tanstack/react-router'
import { http, HttpResponse } from 'msw'
import { fireEvent, render, screen, waitFor } from 'tests-utils/custom-render'
import { buildMockUrl } from 'tests-utils/msw/buildMockUrl'
import {
  serverResponseAWSMock,
  serverResponseSelfHostedMock,
} from 'tests-utils/msw/servers/responseMocks'
import server from 'tests-utils/server'

import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials'

import { EditServerForm } from '.'

jest.mock('@tanstack/react-router', () => ({
  ...jest.requireActual('@tanstack/react-router'),
  useNavigate: jest.fn(),
}))

jest.mock('src/hooks/useUserPermissions', () => ({
  useUserPermissions: () => ({
    isUserAllowedTo: () => true,
    isLoading: false,
  }),
}))

jest.mock('src/services/hooks/credentials', () => ({
  useCredentialEnvironmentLink: jest.fn(),
}))

const credential = {
  id: 7,
  name: 'aws-credential',
}

const submitUntouchedForm = async (
  serverData: typeof serverResponseSelfHostedMock
) => {
  const updateRequest = jest.fn()

  server.use(
    http.get(buildMockUrl('servers/:serverId'), () =>
      HttpResponse.json(serverData)
    ),
    http.put(buildMockUrl('servers/:serverId'), async ({ request }) => {
      updateRequest(await request.json())
      return new HttpResponse(null, { status: 204 })
    })
  )

  render(
    <EditServerForm
      projectId={1}
      environmentId={2}
      serverId={serverData.id}
    />
  )

  fireEvent.click(await screen.findByText('Confirm'))
  await waitFor(() => expect(updateRequest).toHaveBeenCalledTimes(1))

  return updateRequest.mock.calls[0][0]
}

describe('EditServerForm', () => {
  beforeEach(() => {
    jest.mocked(useNavigate).mockReturnValue(jest.fn())
    jest.mocked(useCredentialEnvironmentLink).mockImplementation(
      ({ provider } = {}) =>
        ({
          data:
            provider === serverResponseAWSMock.provider_name
              ? [credential]
              : [],
          isLoading: false,
        }) as unknown as ReturnType<typeof useCredentialEnvironmentLink>
    )
  })

  it('does not send a credential for a self-hosted server', async () => {
    const body = await submitUntouchedForm(serverResponseSelfHostedMock)

    expect(body).toEqual({
      id: serverResponseSelfHostedMock.id,
      ip_address: serverResponseSelfHostedMock.ip_address,
      ssh_port: serverResponseSelfHostedMock.ssh_port,
      max_parallel_actions: serverResponseSelfHostedMock.max_parallel_actions,
    })
  })

  it('sends the current credential for a cloud server', async () => {
    const body = await submitUntouchedForm({
      ...serverResponseAWSMock,
      credential,
    } as typeof serverResponseAWSMock)

    expect(body).toEqual(expect.objectContaining({ credential_id: '7' }))
  })
})
