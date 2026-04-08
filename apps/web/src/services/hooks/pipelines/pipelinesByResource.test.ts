import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { usePipelinesByResource } from './pipelinesByResource'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('usePipelinesByResource', () => {
  const mockData = {
    data: [
      {
        id: 1,
        name: 'Test Pipeline',
      },
    ],
    pageCount: 1,
  }

  const mockApiMutate = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should return pipelines data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      usePipelinesByResource({
        resourceType: 'environments',
        resourceId: 1,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].name).toBe('Test Pipeline')
  })

  it('should handle addPipelineAction', async () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      usePipelinesByResource({
        resourceType: 'environments',
        resourceId: 1,
      })
    )

    await result.current.addPipelineAction(
      {
        id: 1,
      },
      jest.fn(),
      jest.fn()
    )

    expect(mockApiMutate).toHaveBeenCalled()
  })

  it('should not fetch when required parameters are missing', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() =>
      usePipelinesByResource({
        resourceType: undefined,
        resourceId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })
})
