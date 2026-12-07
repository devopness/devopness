import '@testing-library/jest-dom'

import { SdkModels } from '@devopness/sdk-js'
import { renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useSubnets } from './subnetList'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useSubnets', () => {
  const mockApiMutate = jest.fn()
  const mockData = {
    data: [
      {
        id: 1,
        cidr: '10.0.0.0/24',
        name: 'Test Subnet',
      },
    ],
    pageCount: 1,
  }

  beforeEach(() => {
    jest.resetAllMocks()
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should return subnets data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useSubnets({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Subnet')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle adding a subnet', async () => {
    const mockApiMutate = jest.fn().mockImplementation(async (apiCall) => {
      await apiCall()
    })
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useSubnets({
        environmentId: 1,
      })
    )

    await result.current.add(1, {
      name: 'New Subnet',
      type: SdkModels.SubnetType.Public,
      credential_id: 1,
      provision_input: {
        settings: {
          cidr_block: '10.0.1.0/24',
          region: 'us-east-1',
          zone: 'us-east-1a',
          region_human_readable: 'US East 1',
        },
      },
    })

    expect(mockApiMutate).toHaveBeenCalledTimes(1)
  })

  it('should not fetch when networkId is undefined', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useSubnets({
        environmentId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })
})
