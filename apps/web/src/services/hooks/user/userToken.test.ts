import '@testing-library/jest-dom'

import type { SdkExceptions } from '@devopness/sdk-js'
import { act, renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import devopnessApi from '../../devopness/api'
import { useUserToken } from './userToken'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

const tokenId = 'api-token-id'
const mockToken = {
  id: tokenId,
  name: 'My Personal Token',
  token: 'xyz-123',
}

describe('useUserToken', () => {
  it('should be able to return a single user personal access token', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: mockToken,
      },
    })

    const { result } = renderHook(() => useUserToken(tokenId), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data?.id).toBe(tokenId)
    expect(result.current.data?.name).toBe('My Personal Token')
  })

  it('should be able to return an error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Token not found',
        status: 404,
      } as SdkExceptions.ErrorResponseData,
      data: undefined,
    })

    const { result } = renderHook(() => useUserToken(tokenId), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error.message).toBe('Token not found')
    expect(result.current.error.status).toBe(404)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to return isLoading as true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result } = renderHook(() => useUserToken(tokenId), {
      wrapper: ContextProvidersWrapper,
    })

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should not make an API call without a tokenId', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    devopnessApiMock.apiTokens.getUserPersonalAccessToken.mockReturnValue()

    const { result } = renderHook(() => useUserToken(undefined), {
      wrapper: ContextProvidersWrapper,
    })

    expect(
      devopnessApiMock.apiTokens.getUserPersonalAccessToken
    ).not.toHaveBeenCalled()
    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to create a user personal access token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const payload = {
      name: 'New Personal Token',
      expiresAt: '2025-09-03 15:21:00',
    }

    devopnessApiMock.apiTokens.addUserPersonalAccessToken.mockResolvedValue({
      status: 201,
      success: true,
      data: {
        id: 'new-token-id',
        name: 'New Personal Token',
      },
    })

    const { result } = renderHook(() => useUserToken(), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      result.current.create(payload, callbackSuccess, callbackError)
    )

    expect(
      devopnessApiMock.apiTokens.addUserPersonalAccessToken
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.apiTokens.addUserPersonalAccessToken
    ).toHaveBeenCalledWith({
      name: 'New Personal Token',
      expires_at: '2025-09-03 15:21:00',
    })
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should be able to rotate a user personal access token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const payload = {
      expiresAt: '2025-09-03 15:21:00',
    }

    devopnessApiMock.apiTokens.rotateUserPersonalAccessToken.mockResolvedValue({
      status: 200,
      success: true,
      data: {
        id: tokenId,
        name: 'My Personal Token',
        token: 'xyz-456',
      },
    })

    const { result } = renderHook(() => useUserToken(tokenId), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      result.current.rotate(payload, callbackSuccess, callbackError)
    )

    expect(
      devopnessApiMock.apiTokens.rotateUserPersonalAccessToken
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.apiTokens.rotateUserPersonalAccessToken
    ).toHaveBeenCalledWith(tokenId, {
      id: tokenId,
      expires_at: '2025-09-03 15:21:00',
    })
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should be able to revoke a user personal access token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    devopnessApiMock.apiTokens.revokeUserPersonalAccessToken.mockResolvedValue({
      status: 204,
      success: true,
    })

    const { result } = renderHook(() => useUserToken(tokenId), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() => result.current.revoke(callbackSuccess, callbackError))

    expect(
      devopnessApiMock.apiTokens.revokeUserPersonalAccessToken
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.apiTokens.revokeUserPersonalAccessToken
    ).toHaveBeenCalledWith(tokenId)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })
})
