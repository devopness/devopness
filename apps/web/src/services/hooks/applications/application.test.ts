import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useApplication } from './application'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useApplication', () => {
  const mockData = {
    data: {
      id: 1,
      name: 'Test App',
    },
  }

  const mockApiMutate = jest.fn()

  beforeEach(() => {
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should return application data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() => useApplication(1))

    expect(result.current.application).toBe(mockData)
    expect(result.current.data).toBe(mockData.data)
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch',
      status: 500,
    }

    useSWRMock.mockReturnValue({
      data: undefined,
      error: mockError,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() => useApplication(1))

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should handle loading state', () => {
    useSWRMock.mockReturnValue({
      data: undefined,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() => useApplication(1))

    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should not fetch when applicationId is undefined', () => {
    const { result } = renderHook(() => useApplication(undefined))

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeTruthy()
  })

  describe('CRUD operations', () => {
    const mockCallbackSuccess = jest.fn()
    const mockCallbackError = jest.fn()

    it('should handle create operation', async () => {
      const { result } = renderHook(() => useApplication(1))

      await result.current.create(
        {
          environmentId: 1,
          name: 'New App',
          credential_id: 1,
          engine_version: '1.0.0',
          framework: 'React',
          programming_language: 'TypeScript',
          repository: 'https://github.com/test/test',
          default_branch: 'main',
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).toHaveBeenCalled()
    })

    it('should handle update operation', async () => {
      const { result } = renderHook(() => useApplication(1))

      await result.current.update(
        {
          id: 1,
          name: 'Updated App',
          credential_id: 1,
          engine_version: '1.0.0',
          framework: 'React',
          programming_language: 'TypeScript',
          repository: 'https://github.com/test/test',
          default_branch: 'main',
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).toHaveBeenCalled()
    })

    it('should handle remove operation', async () => {
      const { result } = renderHook(() => useApplication(1))

      await result.current.remove(
        {
          resourceId: 1,
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).toHaveBeenCalled()
    })

    it('should not create when environmentId is undefined', async () => {
      const { result } = renderHook(() => useApplication(1))

      await result.current.create(
        {
          name: 'New App',
          credential_id: 1,
          engine_version: '1.0.0',
          framework: 'React',
          programming_language: 'TypeScript',
          repository: 'https://github.com/test/test',
          default_branch: 'main',
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).not.toHaveBeenCalled()
    })
  })

  describe('mutation states', () => {
    beforeEach(() => {
      useHandleApiMutateMock.mockReturnValue({
        apiMutate: mockApiMutate,
        isMutating: true,
      })
    })

    it('should reflect mutation states correctly', () => {
      const { result } = renderHook(() => useApplication(1))

      expect(result.current.isSubmitting).toBeTruthy()
      expect(result.current.isCreating).toBeTruthy()
      expect(result.current.isUpdating).toBeTruthy()
      expect(result.current.isRemoving).toBeTruthy()
    })
  })
})
