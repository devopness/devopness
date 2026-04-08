import '@testing-library/jest-dom'

import { useState } from 'react'
import devopnessApi from 'src/services/devopness/api'
import type { SWRHook } from 'swr'
import useSWR from 'swr'

import { useNetworkRule } from './networkRule'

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

describe('Network rules', () => {
  it('should be able to return a network rules', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Network rule',
        },
      },
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const networkRules = useNetworkRule(1)

    expect(networkRules.error).toBeUndefined()
    expect(networkRules.isError).toBeFalsy()
    expect(networkRules.isLoading).toBeFalsy()
    expect(networkRules.networkRule?.id).toBe(1)
    expect(networkRules.networkRule?.name).toBe('Network rule')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Network rules not found',
        status: 404,
      },
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const networkRules = useNetworkRule(1)

    expect(networkRules.error.message).toBe('Network rules not found')
    expect(networkRules.error.status).toBe(404)
    expect(networkRules.isError).toBeTruthy()
    expect(networkRules.isLoading).toBeFalsy()
    expect(networkRules.networkRule).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    useStateMock.mockReturnValue([
      true,
      () => null,
    ])

    const networkRules = useNetworkRule(1)

    expect(networkRules.error).toBeUndefined()
    expect(networkRules.isError).toBeFalsy()
    expect(networkRules.isLoading).toBeTruthy()
    expect(networkRules.networkRule).toBeUndefined()
  })

  it('should be able to remove a network rules', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          data: {
            id: 1,
            name: 'Network rule',
          },
        },
      },
    })
    devopnessApiMock.networkRules.getNetworkRule.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          name: 'Network rule',
        },
      },
    })
    devopnessApiMock.networkRules.deleteNetworkRule.mockReturnValue({
      status: 204,
      success: true,
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const networkRules = useNetworkRule(1)

    await networkRules.remove(1, callbackSuccess, callbackError)

    expect(
      devopnessApiMock.networkRules.deleteNetworkRule
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.networkRules.deleteNetworkRule
    ).toHaveBeenCalledWith(1)
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to remove a network rules', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.networkRules.getNetworkRule.mockReturnValue({
      status: 200,
      data: {
        message: {
          user: {
            id: 1,
          },
          team: {
            id: 1,
          },
        },
      },
    })
    devopnessApiMock.networkRules.deleteNetworkRule.mockRejectedValue({
      status: 500,
      success: false,
      message: 'Internal server error',
    })
    useStateMock.mockReturnValue([
      false,
      () => null,
    ])
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()

    const networkRules = useNetworkRule(1)

    await networkRules.remove(1, callbackSuccess, callbackError)

    expect(
      devopnessApiMock.networkRules.deleteNetworkRule
    ).toHaveBeenCalledTimes(1)
    expect(
      devopnessApiMock.networkRules.deleteNetworkRule
    ).toHaveBeenCalledWith(1)
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })
})
