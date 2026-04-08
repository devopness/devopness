import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import type { SWRHook } from 'swr'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import { useSslCertificate } from './sslCertificate'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('src/hooks/notification', () => ({
  useNotifications: jest.fn(() => ({
    notifyError: jest.fn(),
  })),
}))

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team member', () => {
  it('should be able to return a team member', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    const { result: sslCertificate } = renderHook(() => useSslCertificate(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(sslCertificate.current.error).toBeUndefined()
    expect(sslCertificate.current.isError).toBeFalsy()
    expect(sslCertificate.current.isLoading).toBeFalsy()
    expect(sslCertificate.current.sslCertificate?.id).toBe(1)
    expect(sslCertificate.current.sslCertificate?.name).toBe('Ssl certificate')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Team member not found',
        status: 404,
      },
      data: undefined,
    })
    const { result: sslCertificate } = renderHook(() => useSslCertificate(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(sslCertificate.current.error?.message).toBe('Team member not found')
    expect(sslCertificate.current.error?.status).toBe(404)
    expect(sslCertificate.current.isError).toBeTruthy()
    expect(sslCertificate.current.isLoading).toBeFalsy()
    expect(sslCertificate.current.sslCertificate).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    const { result: sslCertificate } = renderHook(() => useSslCertificate(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(sslCertificate.current.error).toBeUndefined()
    expect(sslCertificate.current.isError).toBeFalsy()
    expect(sslCertificate.current.isLoading).toBeTruthy()
    expect(sslCertificate.current.sslCertificate).toBeUndefined()
  })

  it('should be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    devopnessApiMock.sslCertificates.getSslCertificate.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    devopnessApiMock.sslCertificates.deleteSslCertificate.mockReturnValue({
      status: 204,
      success: true,
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: sslCertificate } = renderHook(() => useSslCertificate(1), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      sslCertificate.current.remove(
        {
          resourceId: 1,
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toHaveBeenCalledWith(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    devopnessApiMock.sslCertificates.getSslCertificate.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    devopnessApiMock.sslCertificates.deleteSslCertificate.mockRejectedValue({
      status: 501,
      success: false,
      message: 'Internal server error',
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const { result: sslCertificate } = renderHook(() => useSslCertificate(1), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      sslCertificate.current.remove(
        {
          resourceId: 1,
        },
        callbackSuccess,
        callbackError
      )
    )
    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toHaveBeenCalledWith(1)
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalled()
  })
})
