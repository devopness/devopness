import '@testing-library/jest-dom'
import { renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import { useVariables } from './variableList'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useVariables', () => {
  const mockApiMutate = jest.fn()
  const mockData = {
    data: [
      {
        id: 1,
        key: 'TEST_VAR',
        value: 'test-value',
      },
    ],
    pageCount: 1,
  }

  beforeEach(() => {
    jest.clearAllMocks()
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('should return variables data successfully', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useVariables({
        resourceType: 'virtual-hosts',
        resourceId: 1,
        page: 1,
        perPage: 10,
      })
    )

    expect(result.current.data).toHaveLength(1)
    expect(result.current.data[0].key).toBe('TEST_VAR')
    expect(result.current.pageCount).toBe(1)
  })

  it('should handle adding a variable', async () => {
    const mockAddVariable = jest.fn().mockResolvedValue({
      status: 200,
    })
    devopnessApiMock.variables.addVariable = mockAddVariable

    const mockApiMutate = jest
      .fn()
      .mockImplementation(async (apiCall, onSuccess, onError) => {
        try {
          const result = await apiCall()
          onSuccess?.(result)
        } catch (error) {
          onError?.(error)
        }
      })
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
    useSWRMock.mockReturnValue({
      isLoading: false,
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() =>
      useVariables({
        resourceType: 'applications',
        resourceId: 1,
      })
    )

    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    await result.current.add(
      {
        key: 'NEW_VAR',
        value: 'new-value',
        type: SdkModels.VariableType.Variable,
        target: SdkModels.VariableTarget.OsEnvVar,
        hidden: false,
      },
      callbackSuccess,
      callbackError
    )

    expect(mockApiMutate).toHaveBeenCalledTimes(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not fetch when required parameters are missing', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
    })
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })

    const { result } = renderHook(() =>
      useVariables({
        resourceType: undefined,
        resourceId: undefined,
      })
    )

    expect(result.current.data).toHaveLength(0)
    expect(result.current.isLoading).toBeTruthy()
  })
})
