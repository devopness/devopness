import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import devopnessApi from '../../devopness/api'
import { useUserOAuthClient } from './userOAuthClient'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

const clientId = '2ce16039-4db1-4862-9881-ed0b370cb51a'
const mockClient = {
  client_id: clientId,
  name: 'Devopness MCP Server',
  connected_at: '2026-07-31T10:36:57.000000Z',
  connection_active: true,
  scopes: ['update-action'],
}

describe('useUserOAuthClient', () => {
  beforeEach(() => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockClient,
      },
    })
  })

  it('resolves one client by id for the confirmation screen', () => {
    const { result } = renderHook(() => useUserOAuthClient(clientId), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.data?.name).toBe('Devopness MCP Server')
    expect(useSWRMock).toHaveBeenCalledWith(
      [clientId, `users/oauth/clients/${clientId}`],
      expect.any(Function),
      expect.any(Object)
    )
  })

  it('disconnects the client through the users API', async () => {
    devopnessApiMock.users.deleteUserOAuthClient.mockResolvedValue({
      status: 204,
      success: true,
    })

    const { result } = renderHook(() => useUserOAuthClient(clientId), {
      wrapper: ContextProvidersWrapper,
    })
    const callbackSuccess = jest.fn()

    await act(async () => {
      await result.current.disconnect(callbackSuccess)
    })

    expect(devopnessApiMock.users.deleteUserOAuthClient).toHaveBeenCalledWith(
      clientId
    )
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
  })
})
