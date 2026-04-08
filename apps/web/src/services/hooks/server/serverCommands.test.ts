import { renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import useSWR from 'swr'

import { useServerCommands } from './serverCommands'

jest.mock('swr')
jest.mock('src/services/devopness/api')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

/**
 * Test suite for useServerCommands hook
 *
 * This hook fetches server commands using the devopness API SDK.
 * We test both the SWR implementation and the correct usage of the SDK.
 */
describe('useServerCommands', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Setup the SDK mock
    devopnessApiMock.servers = {
      getServerCommands: jest.fn(),
    }
  })

  const mockServerCommands = {
    connect_command: 'connect_command',
  } satisfies ReturnType<typeof useServerCommands>['data']

  /**
   * Tests for successful data fetching scenarios
   */
  describe('successful scenarios', () => {
    it('should return data correctly when serverId is provided', () => {
      useSWRMock.mockReturnValue({
        isValidating: false,
        mutate: jest.fn(),
        isLoading: false,
        error: undefined,
        data: {
          data: mockServerCommands,
        },
      })

      const { result } = renderHook(() =>
        useServerCommands({
          serverId: 1,
        })
      )

      expect(result.current.error).toBeUndefined()
      expect(result.current.isError).toBeFalsy()
      expect(result.current.isLoading).toBeFalsy()
      expect(result.current.data).toStrictEqual(mockServerCommands)
    })

    it('should call SDK getServerCommands with correct serverId', () => {
      const serverId = 123
      renderHook(() =>
        useServerCommands({
          serverId,
        })
      )

      // Verify that the fetcher function is called with the correct serverId
      const fetcherFn = useSWRMock.mock.calls[0][1]
      expect(fetcherFn).toBeDefined()
      fetcherFn?.([
        serverId,
        `/servers/${serverId}/commands`,
      ])

      expect(devopnessApiMock.servers.getServerCommands).toHaveBeenCalledWith(
        serverId
      )
      expect(devopnessApiMock.servers.getServerCommands).toHaveBeenCalledTimes(
        1
      )
    })
  })

  /**
   * Tests for error handling scenarios
   */
  describe('error scenarios', () => {
    it('should return error state when API call fails', () => {
      const errorMock = {
        message: 'Server commands not found',
        status: 404,
      }

      useSWRMock.mockReturnValue({
        mutate: jest.fn(),
        isLoading: false,
        isValidating: false,
        error: errorMock,
        data: undefined,
      })

      const { result } = renderHook(() =>
        useServerCommands({
          serverId: 1,
        })
      )

      expect(result.current.isError).toBeTruthy()
      expect(result.current.isLoading).toBeFalsy()
      expect(result.current.data).toBeUndefined()
    })

    it('should handle SDK throwing an error', async () => {
      const error = new Error('API Error')
      devopnessApiMock.servers.getServerCommands.mockRejectedValue(error)

      const serverId = 123
      renderHook(() =>
        useServerCommands({
          serverId,
        })
      )

      // Verify that the fetcher function handles the error
      const fetcherFn = useSWRMock.mock.calls[0][1]
      await expect(
        fetcherFn?.([
          serverId,
          `/servers/${serverId}/commands`,
        ])
      ).rejects.toThrow('API Error')
    })
  })

  /**
   * Tests for loading states
   */
  describe('loading states', () => {
    it('should return loading state while fetching data', () => {
      useSWRMock.mockReturnValue({
        mutate: jest.fn(),
        isLoading: false,
        isValidating: true,
        error: undefined,
        data: undefined,
      })

      const { result } = renderHook(() =>
        useServerCommands({
          serverId: 1,
        })
      )

      expect(result.current.error).toBeUndefined()
      expect(result.current.isError).toBeFalsy()
      expect(result.current.isLoading).toBeTruthy()
      expect(result.current.data).toBeUndefined()
    })
  })

  /**
   * Tests for edge cases and configuration
   */
  describe('edge cases and configuration', () => {
    it('should not fetch data when serverId is undefined', () => {
      useSWRMock.mockReturnValue({
        mutate: jest.fn(),
        isLoading: false,
        isValidating: false,
        error: undefined,
        data: undefined,
      })

      const { result } = renderHook(() =>
        useServerCommands({
          serverId: undefined,
        })
      )

      expect(result.current.error).toBeUndefined()
      expect(result.current.isError).toBeFalsy()
      expect(result.current.isLoading).toBeFalsy()
      expect(result.current.data).toBeUndefined()
      expect(devopnessApiMock.servers.getServerCommands).not.toHaveBeenCalled()
    })

    it('should pass custom SWR options to the hook', () => {
      const customOptions = {
        revalidateOnFocus: false,
        refreshInterval: 5000,
      }

      renderHook(() =>
        useServerCommands({
          serverId: 1,
          options: customOptions,
        })
      )

      expect(useSWRMock).toHaveBeenCalledWith(
        expect.anything(),
        expect.anything(),
        customOptions
      )
    })
  })
})
