import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import devopnessApi from '../../devopness/api'
import { useProjectAPIToken } from './projectAPIToken'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

const projectId = 1
const tokenId = 'api-token-id'

describe('useProjectAPIToken', () => {
  it('should be able to return a project API token', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: tokenId,
          name: 'My API Token',
          token: 'xyz-123',
        },
      },
    })

    const { result } = renderHook(
      () => useProjectAPIToken(projectId, tokenId),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data?.id).toBe(tokenId)
    expect(result.current.data?.name).toBe('My API Token')
  })

  it('should be able to return an error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Token not found',
        status: 404,
      },
      data: undefined,
    })

    const { result } = renderHook(
      () => useProjectAPIToken(projectId, tokenId),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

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

    const { result } = renderHook(
      () => useProjectAPIToken(projectId, tokenId),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should not be able to return data without projectId and tokenId', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    devopnessApiMock.apiTokens.getProjectApiToken.mockReturnValue()

    const { result } = renderHook(
      () => useProjectAPIToken(undefined, undefined),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    expect(devopnessApiMock.apiTokens.getProjectApiToken).not.toHaveBeenCalled()
    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to create a project API token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const payload = {
      name: 'New Token',
      roleId: 1,
      expiresAt: '2025-09-03 15:21:00',
    }

    devopnessApiMock.apiTokens.addProjectApiToken.mockResolvedValue({
      status: 201,
      success: true,
      data: {
        id: 'new-token-id',
        name: 'New Token',
      },
    })

    const { result } = renderHook(() => useProjectAPIToken(projectId), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      result.current.create(payload, callbackSuccess, callbackError)
    )

    expect(devopnessApiMock.apiTokens.addProjectApiToken).toHaveBeenCalledTimes(
      1
    )
    expect(devopnessApiMock.apiTokens.addProjectApiToken).toHaveBeenCalledWith(
      projectId,
      {
        name: 'New Token',
        role_id: 1,
        expires_at: '2025-09-03 15:21:00',
      }
    )
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should be able to rotate a project API token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const payload = {
      expiresAt: '2025-09-03 15:21:00',
    }

    devopnessApiMock.apiTokens.rotateProjectApiToken.mockResolvedValue({
      status: 200,
      success: true,
      data: {
        id: tokenId,
        name: 'My API Token',
        token: 'xyz-456',
      },
    })

    const { result } = renderHook(
      () => useProjectAPIToken(projectId, tokenId),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    await act(() =>
      result.current.rotate(payload, callbackSuccess, callbackError)
    )

    expect(
      devopnessApiMock.apiTokens.rotateProjectApiToken
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.apiTokens.rotateProjectApiToken
    ).toHaveBeenCalledWith(projectId, tokenId, {
      id: tokenId,
      expires_at: '2025-09-03 15:21:00',
    })
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should be able to revoke a project API token', async () => {
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    devopnessApiMock.apiTokens.revokeProjectApiToken.mockResolvedValue({
      status: 204,
      success: true,
    })

    const { result } = renderHook(
      () => useProjectAPIToken(projectId, tokenId),
      {
        wrapper: ContextProvidersWrapper,
      }
    )

    await act(() => result.current.revoke(callbackSuccess, callbackError))

    expect(
      devopnessApiMock.apiTokens.revokeProjectApiToken
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.apiTokens.revokeProjectApiToken
    ).toHaveBeenCalledWith(projectId, tokenId)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })
})
