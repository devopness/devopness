import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  ResourceLastActionStatus,
  ResourceName,
  resourceSummaryToDetails,
} from 'src/components/ResourcesSummary/utils'
import { useSshKeys } from 'src/services/hooks/sshKeys/sshKeyList'
import { renderHook } from 'tests-utils/custom-render'

import { useSshKeySummary } from './useSshKeySummary'

jest.mock('src/services/hooks/sshKeys/sshKeyList')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  resourceSummaryToDetails: jest.fn(),
  ResourceName: jest.fn(),
  ResourceLastActionStatus: jest.fn(),
  getResourceId: jest.fn((r) => r.id),
  getResourceProjectId: jest.fn((r) => r.project_id),
}))

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

describe('useSshKeySummary', () => {
  const projectId = 1
  const environmentId = 2

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useLocation as jest.Mock).mockReturnValue({
      pathname: '/projects/1/environments/2/ssh-keys',
    })
    ;(useNavigate as jest.Mock).mockReturnValue(jest.fn())
    ;(useSshKeys as jest.Mock).mockReturnValue({
      data: [
        {
          id: 30,
          name: 'My SSH Key',
          project_id: 1,
          fingerprint: 'sha256:abcd...',
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(ResourceName as jest.Mock).mockReturnValue('My Key JSX')
    ;(resourceSummaryToDetails as jest.Mock).mockImplementation(
      (name) => `${name} JSX`
    )
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Completed JSX')
  })

  it('should return mapped data', () => {
    const { result } = renderHook(() =>
      useSshKeySummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 30,
      name: 'My Key JSX',
      fingerprint: 'fingerprint JSX',
      last_action_status: 'Completed JSX',
    })
    expect(result.current.actions).toMatchObject({ deploy: true })
    expect(result.current.navigateCallback).toBeDefined()
  })

  it('should call useSshKeys with correct params', () => {
    renderHook(() => useSshKeySummary({ projectId, environmentId }))

    expect(useSshKeys).toHaveBeenCalledWith(
      expect.objectContaining({
        environmentId: 2,
        page: 1,
      })
    )
  })

  it('should handle deploy action in navigateCallback', () => {
    const mockNavigate = jest.fn()
    ;(useNavigate as jest.Mock).mockReturnValue(mockNavigate)

    const { result } = renderHook(() =>
      useSshKeySummary({ projectId, environmentId })
    )

    result.current.navigateCallback!('deploy', { id: 30 })

    expect(mockNavigate).toHaveBeenCalledWith(
      expect.objectContaining({
        to: '/projects/1/environments/2/ssh-keys/30/deploy',
      })
    )
  })
})
