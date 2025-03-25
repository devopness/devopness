import '@testing-library/jest-dom'
import { act } from 'react-dom/test-utils'

import { renderHook } from '@testing-library/react-hooks'

import { useTeamInvitation } from './userTeamInvitation'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

// Mock dependencies
jest.mock('src/services/devopness/api')
jest.mock('src/services/hooks/handleApiMutate')

// Setup type-safe mocks
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

describe('useTeamInvitation', () => {
  const mockApiMutate = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
    // Setup default mock implementation for useHandleApiMutate
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  describe('accept invitation', () => {
    it('should successfully accept a team invitation', async () => {
      // Mock successful API response
      const mockSuccessResponse = {
        status: 200,
        data: {
          id: '123',
          status: 'accepted',
        },
      }
      const mockAcceptTeamInvitation = jest
        .fn()
        .mockResolvedValue(mockSuccessResponse)

      // Setup API mock to return success
      devopnessApiMock.teamInvitations.acceptTeamInvitation =
        mockAcceptTeamInvitation

      // Mock apiMutate to execute the API call and callbacks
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

      const callbackSuccess = jest.fn()
      const callbackError = jest.fn()

      const { result } = renderHook(() => useTeamInvitation())

      await act(async () => {
        result.current.accept('123', callbackSuccess, callbackError)
      })

      expect(
        devopnessApiMock.teamInvitations.acceptTeamInvitation
      ).toHaveBeenCalledWith('123')
      expect(callbackSuccess).toHaveBeenCalledWith(mockSuccessResponse)
      expect(callbackError).not.toHaveBeenCalled()
    })

    it('should handle errors when accepting team invitation fails', async () => {
      // Mock API error
      const mockError = {
        status: 404,
        message: 'Invitation not found',
      }
      const mockAcceptTeamInvitation = jest.fn().mockRejectedValue(mockError)

      // Setup API mock to throw error
      devopnessApiMock.teamInvitations.acceptTeamInvitation =
        mockAcceptTeamInvitation

      // Mock apiMutate to execute the API call and callbacks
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

      const callbackSuccess = jest.fn()
      const callbackError = jest.fn()

      const { result } = renderHook(() => useTeamInvitation())

      await act(async () => {
        result.current.accept('123', callbackSuccess, callbackError)
      })

      expect(
        devopnessApiMock.teamInvitations.acceptTeamInvitation
      ).toHaveBeenCalledWith('123')
      expect(callbackSuccess).not.toHaveBeenCalled()
      expect(callbackError).toHaveBeenCalledWith(mockError)
    })
  })

  describe('reject invitation', () => {
    it('should successfully reject a team invitation', async () => {
      // Mock successful API response
      const mockSuccessResponse = {
        status: 200,
        data: {
          id: '123',
          status: 'rejected',
        },
      }
      const mockRejectTeamInvitation = jest
        .fn()
        .mockResolvedValue(mockSuccessResponse)

      // Setup API mock to return success
      devopnessApiMock.teamInvitations.rejectTeamInvitation =
        mockRejectTeamInvitation

      // Mock apiMutate to execute the API call and callbacks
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

      const callbackSuccess = jest.fn()
      const callbackError = jest.fn()

      const { result } = renderHook(() => useTeamInvitation())

      await act(async () => {
        result.current.reject('123', callbackSuccess, callbackError)
      })

      expect(
        devopnessApiMock.teamInvitations.rejectTeamInvitation
      ).toHaveBeenCalledWith('123')
      expect(callbackSuccess).toHaveBeenCalledWith(mockSuccessResponse)
      expect(callbackError).not.toHaveBeenCalled()
    })

    it('should handle errors when rejecting team invitation fails', async () => {
      // Mock API error
      const mockError = {
        status: 404,
        message: 'Invitation not found',
      }
      const mockRejectTeamInvitation = jest.fn().mockRejectedValue(mockError)

      // Setup API mock to throw error
      devopnessApiMock.teamInvitations.rejectTeamInvitation =
        mockRejectTeamInvitation

      // Mock apiMutate to execute the API call and callbacks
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

      const callbackSuccess = jest.fn()
      const callbackError = jest.fn()

      const { result } = renderHook(() => useTeamInvitation())

      await act(async () => {
        result.current.reject('123', callbackSuccess, callbackError)
      })

      expect(
        devopnessApiMock.teamInvitations.rejectTeamInvitation
      ).toHaveBeenCalledWith('123')
      expect(callbackSuccess).not.toHaveBeenCalled()
      expect(callbackError).toHaveBeenCalledWith(mockError)
    })

    it('should handle undefined invitationId', async () => {
      const mockApiMutate = jest.fn()
      useHandleApiMutateMock.mockReturnValue({
        apiMutate: mockApiMutate,
        isMutating: false,
      })

      const callbackSuccess = jest.fn()
      const callbackError = jest.fn()

      const { result } = renderHook(() => useTeamInvitation())

      await act(async () => {
        result.current.reject(undefined, callbackSuccess, callbackError)
      })

      expect(mockApiMutate).toHaveBeenCalled()
      expect(
        devopnessApiMock.teamInvitations.rejectTeamInvitation
      ).not.toHaveBeenCalled()
    })
  })

  describe('hook state', () => {
    it('should return isMutating state from useHandleApiMutate', () => {
      useHandleApiMutateMock.mockReturnValue({
        apiMutate: mockApiMutate,
        isMutating: true,
      })

      const { result } = renderHook(() => useTeamInvitation())

      expect(result.current.isMutating).toBe(true)
    })
  })
})
