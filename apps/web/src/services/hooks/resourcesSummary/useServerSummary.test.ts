import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import usePagination from 'src/hooks/usePagination'
import { useServers } from 'src/services/hooks/servers'

import { useResourceActions } from './useResourceActions'
import { useServerSummary } from './useServerSummary'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
  useParams: jest.fn(),
  Link: ({ children }: any) => children,
}))
jest.mock('src/hooks/usePagination')
jest.mock('src/services/hooks/servers')
jest.mock('./useResourceActions')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  getResourceId: jest.fn((fields) => fields.id),
  ResourceIpAddress: jest.fn(() => '1.2.3.4'),
  ResourceLastActionStatus: jest.fn(() => 'last-action-status'),
  ResourceName: jest.fn(({ name }) => name),
  ResourceProvider: jest.fn(() => 'provider'),
  ResourceServerRegion: jest.fn(() => 'region'),
  ResourceStatus: jest.fn(() => 'status'),
}))

const useLocationMock = useLocation as jest.Mock
const useNavigateMock = useNavigate as jest.Mock
const usePaginationMock = usePagination as jest.Mock
const useServersMock = useServers as jest.Mock
const useResourceActionsMock = useResourceActions as jest.Mock

describe('useServerSummary', () => {
  const mockProjectId = 1
  const mockEnvironmentId = 2
  const mockPathname = '/projects/1/environments/2/servers'
  const mockNavigate = jest.fn()
  const mockSetPageCount = jest.fn()

  const mockPagination = {
    currentPage: 1,
    pagination: {},
    setPageCount: mockSetPageCount,
  }

  const mockServersData = [
    {
      id: 101,
      name: 'server-1',
      ip_address: '1.2.3.4',
      provider_name_human_readable: 'DigitalOcean',
      server_region: 'nyc1',
      ssh_port: 22,
    },
  ]

  beforeEach(() => {
    jest.clearAllMocks()
    useLocationMock.mockReturnValue({ pathname: mockPathname })
    useNavigateMock.mockReturnValue(mockNavigate)
    usePaginationMock.mockReturnValue(mockPagination)
    useResourceActionsMock.mockReturnValue({
      actions: [
        { name: 'restart', label: 'Restart' },
      ],
    })
    useServersMock.mockReturnValue({
      data: mockServersData,
      isLoading: false,
      pageCount: 1,
    })
  })

  it('should return mapped table data correctly', () => {
    const { result } = renderHook(() =>
      useServerSummary({
        projectId: mockProjectId,
        environmentId: mockEnvironmentId,
      })
    )

    expect(result.current.data).toHaveLength(1)
    const server = result.current.data[0]
    expect(server.id).toBe(101)
    expect(server.namePlain).toBe('server-1')
    expect(server.cardHeaderLabel).toBe('HOSTNAME')
    expect(server.detailsPageUrl).toBe('/projects/1/environments/2/servers/101')
    expect(server.provider_name_human_readable).toBe('provider')
    expect(server.server_region).toBe('region')
    expect(server.ip_address).toBe('1.2.3.4')
  })

  it('should handle navigateCallback for restart action', () => {
    const { result } = renderHook(() =>
      useServerSummary({
        projectId: mockProjectId,
        environmentId: mockEnvironmentId,
      })
    )

    result.current.navigateCallback('restart', { id: 101 })

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/servers/101/restart',
      state: expect.any(Object),
    })
  })

  it('should handle navigateCallback for remove action', () => {
    const { result } = renderHook(() =>
      useServerSummary({
        projectId: mockProjectId,
        environmentId: mockEnvironmentId,
      })
    )

    result.current.navigateCallback('remove', { id: 101 })

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/servers/101/remove',
      state: expect.any(Object),
    })
  })
})
