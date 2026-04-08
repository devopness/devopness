import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'
import {
  provisionInputMock,
  serverResponseMock,
} from 'tests-utils/msw/servers/responseMocks'

import { useServers } from './serverList'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useServers', () => {
  const mockData = {
    data: [
      serverResponseMock,
    ],
    pageCount: 1,
  }

  const mockApiMutate = jest.fn()

  beforeEach(() => {
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should return servers data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      useServers({
        environmentId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe(serverResponseMock.name)
  })

  it('should handle add server', async () => {
    const { result } = renderHook(() =>
      useServers({
        environmentId: 1,
      })
    )

    await result.current.add(
      {
        hostname: 'test-server',
        credential_id: '1',
        provision_input: provisionInputMock,
      },
      jest.fn(),
      jest.fn()
    )

    expect(mockApiMutate).toHaveBeenCalled()
  })

  it('should not add server when environmentId is undefined', async () => {
    const { result } = renderHook(() =>
      useServers({
        environmentId: undefined,
      })
    )

    await result.current.add(
      {
        hostname: 'test-server',
        credential_id: '1',
        provision_input: provisionInputMock,
      },
      jest.fn(),
      jest.fn()
    )

    expect(mockApiMutate).not.toHaveBeenCalled()
  })
})
