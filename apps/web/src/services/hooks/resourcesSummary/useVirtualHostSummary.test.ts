import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  ResourceLastActionStatus,
  ResourceName,
  ResourceSslCertificate,
  resourceSummaryToDetails,
} from 'src/components/ResourcesSummary/utils'
import { useResourceActions } from 'src/services/hooks/resourcesSummary/useResourceActions'
import { useVirtualHosts } from 'src/services/hooks/virtualHosts/virtualHostList'
import { renderHook } from 'tests-utils/custom-render'

import { useVirtualHostSummary } from './useVirtualHostSummary'

jest.mock('src/services/hooks/virtualHosts/virtualHostList')
jest.mock('src/services/hooks/resourcesSummary/useResourceActions')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  resourceSummaryToDetails: jest.fn(),
  ResourceName: jest.fn(),
  ResourceSslCertificate: jest.fn(),
  ResourceLastActionStatus: jest.fn(),
  getResourceId: jest.fn((r) => r.id),
  getResourceProjectId: jest.fn((r) => r.project_id),
}))

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

describe('useVirtualHostSummary', () => {
  const projectId = 1
  const environmentId = 2

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useLocation as jest.Mock).mockReturnValue({
      pathname: '/projects/1/environments/2/virtual-hosts',
    })
    ;(useNavigate as jest.Mock).mockReturnValue(jest.fn())
    ;(useVirtualHosts as jest.Mock).mockReturnValue({
      data: [
        {
          id: 10,
          name: 'example.com',
          project_id: 1,
          type_human_readable: 'Domain name',
          root_directory: '/var/www',
          application_listen_address: '127.0.0.1:3000',
          ssl_certificate: { active: true },
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(useResourceActions as jest.Mock).mockReturnValue({
      actions: [
        { label: 'Deploy', name: 'deploy' },
      ],
    })
    ;(ResourceName as jest.Mock).mockReturnValue('Example Host JSX')
    ;(resourceSummaryToDetails as jest.Mock).mockImplementation(
      (name) => `${name} JSX`
    )
    ;(ResourceSslCertificate as jest.Mock).mockReturnValue('SSL JSX')
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Completed JSX')
  })

  it('should return mapped data', () => {
    const { result } = renderHook(() =>
      useVirtualHostSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 10,
      name: 'Example Host JSX',
      type_human_readable: 'type_human_readable JSX',
      root_directory: 'root_directory JSX',
      application_listen_address: 'application_listen_address JSX',
      ssl_certificate: 'SSL JSX',
      last_action_status: 'Completed JSX',
    })
    expect(result.current.actions).toMatchObject({
      actions: [
        { label: 'Deploy', name: 'deploy' },
      ],
    })
    expect(result.current.navigateCallback).toBeDefined()
  })

  it('should call useVirtualHosts with correct params', () => {
    renderHook(() => useVirtualHostSummary({ projectId, environmentId }))

    expect(useVirtualHosts).toHaveBeenCalledWith(
      expect.objectContaining({
        environmentId: 2,
        page: 1,
      })
    )
  })

  it('should call useResourceActions with correct params', () => {
    renderHook(() => useVirtualHostSummary({ projectId, environmentId }))
    expect(useResourceActions).toHaveBeenCalledWith('virtual-hosts')
  })

  it('should handle remove action in navigateCallback', () => {
    const mockNavigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(mockNavigate)

    const { result } = renderHook(() =>
      useVirtualHostSummary({ projectId, environmentId })
    )

    result.current.navigateCallback!('remove', { id: 10 })

    expect(mockNavigate).toHaveBeenCalledWith({
      href: '/projects/1/environments/2/virtual-hosts/10/remove',
    })
  })
})
