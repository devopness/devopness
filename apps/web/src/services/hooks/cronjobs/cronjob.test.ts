import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import useSWR from 'swr'

import { useCronJob } from './cronjob'

jest.mock('swr')
jest.mock('src/services/hooks/handleApiMutate')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useCronJob', () => {
  const mockData = {
    data: {
      id: 1,
      name: 'Test Cron Job',
      schedule: '* * * * *',
      command: 'echo "test"',
    },
  }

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

  it('should return cron job data successfully', () => {
    useSWRMock.mockReturnValue({
      data: mockData,
      error: undefined,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() => useCronJob(1))

    expect(result.current.data).toBe(mockData.data)
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
  })

  it('should handle error state', () => {
    const mockError = {
      message: 'Failed to fetch cron job',
      status: 500,
    }

    useSWRMock.mockReturnValue({
      data: undefined,
      error: mockError,
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
    })

    const { result } = renderHook(() => useCronJob(1))

    expect(result.current.error).toBe(mockError)
    expect(result.current.isError).toBeTruthy()
  })

  describe('CRUD operations', () => {
    it('should handle create operation', async () => {
      const { result } = renderHook(() => useCronJob(1))

      await result.current.create(
        1,
        {
          name: 'New Cron Job',
          pattern: '* * * * *',
          command: 'echo "test"',
          run_as_user: 'root',
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).toHaveBeenCalled()
    })

    it('should handle update operation', async () => {
      const { result } = renderHook(() => useCronJob(1))

      await result.current.update(
        {
          id: 1,
          name: 'Updated Cron Job',
          pattern: '* * * * *',
          command: 'echo "test"',
          run_as_user: 'root',
        },
        mockCallbackSuccess,
        mockCallbackError
      )

      expect(mockApiMutate).toHaveBeenCalled()
    })

    it('should handle remove operation', async () => {
      const { result } = renderHook(() => useCronJob(1))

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
      const { result } = renderHook(() => useCronJob(1))

      await result.current.create(
        undefined,
        {
          name: 'New Cron Job',
          pattern: '* * * * *',
          command: 'echo "test"',
          run_as_user: 'root',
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
      const { result } = renderHook(() => useCronJob(1))

      expect(result.current.isSubmitting).toBeTruthy()
      expect(result.current.isCreating).toBeTruthy()
      expect(result.current.isUpdating).toBeTruthy()
      expect(result.current.isRemoving).toBeTruthy()
    })
  })

  it('should not fetch when cronJobId is undefined', () => {
    const { result } = renderHook(() => useCronJob(undefined))

    expect(result.current.data).toBeUndefined()
    expect(result.current.isLoading).toBeFalsy()
  })
})
