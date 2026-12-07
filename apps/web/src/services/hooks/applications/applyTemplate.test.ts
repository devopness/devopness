import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

import { useApplyApplicationTemplate } from './applyTemplate'

jest.mock('src/services/hooks/handleApiMutate')

const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useApplyApplicationTemplate', () => {
  const mockApiMutate = jest.fn()
  const mockCallbackSuccess = jest.fn()
  const mockCallbackError = jest.fn()

  beforeEach(() => {
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should apply a template when environmentId is defined', async () => {
    const { result } = renderHook(() => useApplyApplicationTemplate())

    await result.current.apply(
      {
        environmentId: 12,
        templateId: 'hermes-ai-agent',
        templateInputs: {
          application_name: 'hermes-agent',
        },
      },
      mockCallbackSuccess,
      mockCallbackError
    )

    expect(mockApiMutate).toHaveBeenCalled()
  })

  it('should not apply when environmentId is undefined', async () => {
    const { result } = renderHook(() => useApplyApplicationTemplate())

    await result.current.apply(
      {
        templateId: 'hermes-ai-agent',
        templateInputs: {},
      },
      mockCallbackSuccess,
      mockCallbackError
    )

    expect(mockApiMutate).not.toHaveBeenCalled()
  })

  it('should reflect mutation state', () => {
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: true,
    })

    const { result } = renderHook(() => useApplyApplicationTemplate())

    expect(result.current.isApplying).toBeTruthy()
  })
})
