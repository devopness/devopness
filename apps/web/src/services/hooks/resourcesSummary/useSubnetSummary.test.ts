import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import {
  getResourceId,
  ResourceCidrBlock,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceProvider,
  ResourceSubnetZone,
} from 'src/components/ResourcesSummary/utils'
import { useSubnets } from 'src/services/hooks/subnets/subnetList'

import { useSubnetSummary } from './useSubnetSummary'

jest.mock('@tanstack/react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
  Link: (props: any) => props.children,
}))

jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('src/hooks/usePagination', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    pagination: {},
    currentPage: 1,
    setPageCount: jest.fn(),
  })),
}))

jest.mock('src/services/hooks/subnets/subnetList')
jest.mock('src/components/ResourcesSummary/utils')
jest.mock('src/utils/resourceType', () => ({
  getResourceName: jest.fn(() => 'Test Subnet'),
}))

const useSubnetsMock = useSubnets as jest.Mock
const useLocationMock = useLocation as jest.Mock
const useNavigateMock = useNavigate as jest.Mock

describe('useSubnetSummary', () => {
  const projectId = 1
  const environmentId = 1

  beforeEach(() => {
    useLocationMock.mockReturnValue({
      pathname: '/projects/1/environments/1/subnets',
    })
    useNavigateMock.mockReturnValue(jest.fn())
    useSubnetsMock.mockReturnValue({
      data: [
        {
          id: 1,
          name: 'Main Subnet',
          type: 'public',
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(getResourceId as jest.Mock).mockReturnValue(1)
    ;(ResourceName as jest.Mock).mockReturnValue('Main Subnet Name JSX')
    ;(ResourceProvider as jest.Mock).mockReturnValue('Azure Provider JSX')
    ;(ResourceNetworkRegion as jest.Mock).mockReturnValue('East US Region JSX')
    ;(ResourceSubnetZone as jest.Mock).mockReturnValue('Zone 1 JSX')
    ;(ResourceCidrBlock as jest.Mock).mockReturnValue('10.0.1.0/24 JSX')
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Success status')
  })

  it('should return mapped data correctly', () => {
    const { result } = renderHook(() =>
      useSubnetSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 1,
      namePlain: 'Test Subnet',
      cardHeaderLabel: 'NAME',
      provider_name_human_readable: 'Azure Provider JSX',
      network_region: 'East US Region JSX',
      subnet_zone: 'Zone 1 JSX',
      cidr_block: '10.0.1.0/24 JSX',
      type: 'Public',
      last_action_status: 'Success status',
    })
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Test Subnet' })
    )
  })
})
