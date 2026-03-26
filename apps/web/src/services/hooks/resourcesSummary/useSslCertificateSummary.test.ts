import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  ResourceLastActionStatus,
  ResourceName,
  resourceSummaryToDetails,
} from 'src/components/ResourcesSummary/utils'
import { useSslCertificates } from 'src/services/hooks/sslCertificates/sslCertificateList'
import { renderHook } from 'tests-utils/custom-render'

import { useSslCertificateSummary } from './useSslCertificateSummary'

jest.mock('src/services/hooks/sslCertificates/sslCertificateList')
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

describe('useSslCertificateSummary', () => {
  const projectId = 1
  const environmentId = 2

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useLocation as jest.Mock).mockReturnValue({
      pathname: '/projects/1/environments/2/ssl-certificates',
    })
    ;(useNavigate as jest.Mock).mockReturnValue(jest.fn())
    ;(useSslCertificates as jest.Mock).mockReturnValue({
      data: [
        {
          id: 10,
          name: 'example.com',
          project_id: 1,
          issuer_human_readable: "Let's Encrypt",
          active: true,
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(ResourceName as jest.Mock).mockReturnValue('Example SSL JSX')
    ;(resourceSummaryToDetails as jest.Mock).mockImplementation(
      (name) => `${name} JSX`
    )
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Completed JSX')
  })

  it('should return mapped data', () => {
    const { result } = renderHook(() =>
      useSslCertificateSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 10,
      name: 'Example SSL JSX',
      issuer_human_readable: 'issuer_human_readable JSX',
      active: 'active JSX',
      last_action_status: 'Completed JSX',
    })
    expect(result.current.actions).toMatchObject({
      deploy: true,
    })
    expect(result.current.navigateCallback).toBeDefined()
  })

  it('should call useSslCertificates with correct params', () => {
    renderHook(() => useSslCertificateSummary({ projectId, environmentId }))

    expect(useSslCertificates).toHaveBeenCalledWith(
      expect.objectContaining({
        environmentId: 2,
        page: 1,
      })
    )
  })

  it('should handle deploy action in navigateCallback', () => {
    const mockSslCertificates = [
      {
        id: 10,
        name: 'example.com',
        project_id: 1,
        issuer_human_readable: "Let's Encrypt",
        active: true,
      },
    ]
    ;(useSslCertificates as jest.Mock).mockReturnValue({
      data: mockSslCertificates,
      isLoading: false,
      pageCount: 1,
    })

    const mockNavigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(mockNavigate)

    const { result } = renderHook(() =>
      useSslCertificateSummary({ projectId, environmentId })
    )

    result.current.navigateCallback!('deploy', { id: 10 })

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/projects/1/environments/2/ssl-certificates/10/deploy',
      state: {
        'ssl-certificate': JSON.stringify(mockSslCertificates[0]),
      },
    })
  })
})
