import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  ResourceCidrBlock,
  ResourceDirection,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRulePort,
  ResourceProtocol,
} from 'src/components/ResourcesSummary/utils'
import { useNetworkRules } from 'src/services/hooks/networkRules/networkRuleList'
import { renderHook } from 'tests-utils/custom-render'

import { useNetworkRuleSummary } from './useNetworkRuleSummary'

jest.mock('src/services/hooks/networkRules/networkRuleList')
jest.mock('src/components/ResourcesSummary/utils', () => ({
  ResourceCidrBlock: jest.fn(),
  ResourceDirection: jest.fn(),
  ResourceLastActionStatus: jest.fn(),
  ResourceName: jest.fn(),
  ResourceNetworkRulePort: jest.fn(),
  ResourceProtocol: jest.fn(),
  getResourceId: jest.fn((r) => r.id),
  getResourceProjectId: jest.fn((r) => r.project_id),
}))

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
}))

describe('useNetworkRuleSummary', () => {
  const projectId = 1
  const environmentId = 2

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useLocation as jest.Mock).mockReturnValue({
      pathname: '/projects/1/environments/2/network-rules',
    })
    ;(useNavigate as jest.Mock).mockReturnValue(jest.fn())
    ;(useNetworkRules as jest.Mock).mockReturnValue({
      data: [
        {
          id: 1,
          name: 'Test Rule',
          cidr_block: '0.0.0.0/0',
          network_rule_port: '80',
          protocol: 'tcp',
          direction: 'inbound',
          last_action_status: 'completed',
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(ResourceName as jest.Mock).mockReturnValue('Test Rule JSX')
    ;(ResourceCidrBlock as jest.Mock).mockReturnValue('0.0.0.0/0 JSX')
    ;(ResourceNetworkRulePort as jest.Mock).mockReturnValue('80 JSX')
    ;(ResourceProtocol as jest.Mock).mockReturnValue('TCP')
    ;(ResourceDirection as jest.Mock).mockReturnValue('Inbound')
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Completed status')
  })

  it('should return mapped data correctly', () => {
    const { result } = renderHook(() =>
      useNetworkRuleSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 1,
      namePlain: 'Test Rule',
      cardHeaderLabel: 'NAME',
      cidr_block: '0.0.0.0/0 JSX',
      network_rule_port: '80 JSX',
      protocol: 'TCP',
      direction: 'Inbound',
      last_action_status: 'Completed status',
    })
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Test Rule' })
    )
  })

  it('should have deploy action enabled', () => {
    const { result } = renderHook(() =>
      useNetworkRuleSummary({ projectId, environmentId })
    )

    expect(result.current.actions).toEqual({ deploy: true })
  })
})
