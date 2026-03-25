import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import {
  ResourceName,
  ResourceProvider,
} from 'src/components/ResourcesSummary/utils'
import { useCredentials } from 'src/services/hooks/credentials/credentialList'
import { joinPaths } from 'src/utils/joinPaths'

import { useCredentialSummary } from './useCredentialSummary'
import { useResourceActions } from './useResourceActions'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
  Link: ({ children, to }: any) => `<Link to="${to}">${children}</Link>`,
}))

jest.mock('src/services/hooks/credentials/credentialList')
jest.mock('./useResourceActions')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  getResourceId: (fields: any) => fields.id,
  ResourceName: jest.fn(({ name }) => `ResourceName(${name})`),
  ResourceProvider: jest.fn(
    ({ provider_name }) => `ResourceProvider(${provider_name})`
  ),
}))
jest.mock('src/utils/resourceType', () => ({
  getResourceName: (fields: any) => fields.name,
}))

describe('useCredentialSummary', () => {
  const mockNavigate = jest.fn()
  const mockLocation = { pathname: '/projects/3/environments/3/credentials' }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useNavigate as jest.Mock).mockReturnValue(mockNavigate)
    ;(useLocation as jest.Mock).mockReturnValue(mockLocation)
    ;(useResourceActions as jest.Mock).mockReturnValue({
      actions: [
        { label: 'Get Status', name: 'get-status' },
      ],
    })
  })

  it('maps data correctly', () => {
    const mockCredentials = [
      {
        id: 10,
        name: 'Cred 1',
        provider_name: 'digitalocean',
        provider_type_human_readable: 'Cloud Provider',
      },
    ]
    ;(useCredentials as jest.Mock).mockReturnValue({
      data: mockCredentials,
      isLoading: false,
      pageCount: 1,
    })

    const { result } = renderHook(() =>
      useCredentialSummary({ projectId: 3, environmentId: 3 })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 10,
      namePlain: 'Cred 1',
      cardHeaderLabel: 'NAME',
      provider_type_human_readable: 'Cloud Provider',
    })
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Cred 1' })
    )
    expect(ResourceProvider).toHaveBeenCalledWith(mockCredentials[0])
  })

  it('navigates correctly on get-status action', () => {
    const mockCredentials = [
      { id: 10, name: 'Cred 1' },
    ]
    ;(useCredentials as jest.Mock).mockReturnValue({
      data: mockCredentials,
      isLoading: false,
      pageCount: 1,
    })

    const { result } = renderHook(() =>
      useCredentialSummary({ projectId: 3, environmentId: 3 })
    )

    result.current.navigateCallback('get-status', { id: 10 } as any)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/3/environments/3/credentials/10/get-status',
      state: {
        credential: JSON.stringify(mockCredentials[0]),
      },
    })
  })
})
