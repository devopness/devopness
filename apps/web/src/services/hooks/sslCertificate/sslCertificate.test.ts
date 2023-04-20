import '@testing-library/jest-dom'

import { useState } from 'react'

import useSWR, { SWRHook } from 'swr'

import { useSslCertificate } from './sslCertificate'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')
jest.mock('react')
jest.mock('src/hooks/notification', () => ({
  useNotifications: jest.fn(() => ({
    notifyError: jest.fn(),
  })),
}))

const useSWRMock = useSWR as jest.MockedFunction<SWRHook>
const useStateMock = useState as jest.MockedFunction<typeof useState>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team member', () => {
  it('should be able to return a team member', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Ssl certificate',
        },
      },
    })
    useStateMock.mockReturnValue([true, () => null])

    const sslCertificate = useSslCertificate(1)

    expect(sslCertificate.error).toBeUndefined()
    expect(sslCertificate.isError).toBeFalsy()
    expect(sslCertificate.isLoading).toBeFalsy()
    expect(sslCertificate.sslCertificate?.id).toBe(1)
    expect(sslCertificate.sslCertificate?.name).toBe('Ssl certificate')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Team member not found',
        status: 404,
      },
      data: undefined,
    })
    useStateMock.mockReturnValue([true, () => null])

    const sslCertificate = useSslCertificate(1)

    expect(sslCertificate.error.message).toBe('Team member not found')
    expect(sslCertificate.error.status).toBe(404)
    expect(sslCertificate.isError).toBeTruthy()
    expect(sslCertificate.isLoading).toBeFalsy()
    expect(sslCertificate.sslCertificate).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    useStateMock.mockReturnValue([true, () => null])

    const sslCertificate = useSslCertificate(1)

    expect(sslCertificate.error).toBeUndefined()
    expect(sslCertificate.isError).toBeFalsy()
    expect(sslCertificate.isLoading).toBeTruthy()
    expect(sslCertificate.sslCertificate).toBeUndefined()
  })

  it('should be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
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
    useStateMock.mockReturnValue([false, () => null])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const sslCertificate = useSslCertificate(1)

    await sslCertificate.remove(
      { resourceId: 1 },
      callbackSuccess,
      callbackError
    )

    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toBeCalledTimes(1)
    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toBeCalledWith(1)
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should not be able to remove a team member', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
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
      status: 500,
      success: false,
      message: 'Internal server error',
    })
    useStateMock.mockReturnValue([false, () => null])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const sslCertificate = useSslCertificate(1)

    await sslCertificate.remove(
      { resourceId: 1 },
      callbackSuccess,
      callbackError
    )

    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toBeCalledTimes(1)
    expect(
      devopnessApiMock.sslCertificates.deleteSslCertificate
    ).toBeCalledWith(1)
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })
})
