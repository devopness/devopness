import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import { useUserOAuthClients } from './userOAuthClients'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

const mockClients = [
  {
    client_id: '2ce16039-4db1-4862-9881-ed0b370cb51a',
    name: 'Devopness MCP Server',
    connected_at: '2026-07-31T10:36:57.000000Z',
    connection_active: true,
    scopes: ['update-action'],
  },
]

describe('useUserOAuthClients', () => {
  beforeEach(() => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockClients,
        pageCount: 1,
      },
    })
  })

  it('returns the connected clients and pagination metadata', () => {
    const { result } = renderHook(() => useUserOAuthClients({}), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toEqual(mockClients)
    expect(result.current.pageCount).toBe(1)
  })

  it('uses a paginated SWR key for the connected apps path', () => {
    renderHook(() => useUserOAuthClients({ page: 2, perPage: 15 }), {
      wrapper: ContextProvidersWrapper,
    })

    expect(useSWRMock).toHaveBeenCalledWith(
      [2, 15, 'profile/connected-apps?page=2&perPage=15'],
      expect.any(Function),
      expect.any(Object)
    )
  })
})
