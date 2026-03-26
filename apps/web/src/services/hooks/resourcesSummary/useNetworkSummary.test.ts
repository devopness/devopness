import { useLocation, useNavigate } from '@tanstack/react-router'
import { renderHook } from '@testing-library/react'
import {
  getResourceId,
  ResourceCidrBlock,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceProvider,
} from 'src/components/ResourcesSummary/utils'
import { useNetworks } from 'src/services/hooks/networks/networkList'

import { useNetworkSummary } from './useNetworkSummary'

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

jest.mock('src/services/hooks/networks/networkList')
jest.mock('src/components/ResourcesSummary/utils')
jest.mock('src/utils/resourceType', () => ({
  getResourceName: jest.fn(() => 'Test Network'),
}))

const useNetworksMock = useNetworks as jest.Mock
const useLocationMock = useLocation as jest.Mock
const useNavigateMock = useNavigate as jest.Mock

describe('useNetworkSummary', () => {
  const projectId = 1
  const environmentId = 1

  beforeEach(() => {
    useLocationMock.mockReturnValue({
      pathname: '/projects/1/environments/1/networks',
    })
    useNavigateMock.mockReturnValue(jest.fn())
    useNetworksMock.mockReturnValue({
      data: [
        {
          id: 1576,
          name: 'Main Network',
          provider_name_human_readable: 'Microsoft Azure',
          network_region: 'East US (eastus)',
          cidr_block: '10.0.0.0/16',
        },
      ],
      isLoading: false,
      pageCount: 1,
    })
    ;(getResourceId as jest.Mock).mockReturnValue(1576)
    ;(ResourceName as jest.Mock).mockReturnValue('Main Network Name JSX')
    ;(ResourceProvider as jest.Mock).mockReturnValue('Azure Provider JSX')
    ;(ResourceNetworkRegion as jest.Mock).mockReturnValue('East US Region JSX')
    ;(ResourceCidrBlock as jest.Mock).mockReturnValue('10.0.0.0/16 JSX')
    ;(ResourceLastActionStatus as jest.Mock).mockReturnValue('Success status')
  })

  it('should return mapped data correctly', () => {
    const { result } = renderHook(() =>
      useNetworkSummary({ projectId, environmentId })
    )

    expect(result.current.data[0]).toMatchObject({
      id: 1576,
      namePlain: 'Test Network',
      cardHeaderLabel: 'NAME',
      provider_name_human_readable: 'Azure Provider JSX',
      network_region: 'East US Region JSX',
      cidr_block: '10.0.0.0/16 JSX',
      last_action_status: 'Success status',
    })
    expect(result.current.data[0].actions).toBeDefined()
    expect(ResourceName).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Test Network' })
    )
  })
})
