import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import devopnessApi from '../../../services/devopness/api'
import { useUser } from './user'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('User', () => {
  it('should be able to return current user', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'User name',
        },
      },
    })

    const { result: user } = renderHook(useUser)

    expect(user.current.error).toBeUndefined()
    expect(user.current.isError).toBeFalsy()
    expect(user.current.isLoading).toBeFalsy()
    expect(user.current.user?.id).toBe(1)
    expect(user.current.user?.name).toBe('User name')
  })

  it('should be able to return an error', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'User not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: user } = renderHook(useUser)

    expect(user.current.error.message).toBe('User not found')
    expect(user.current.error.status).toBe(404)
    expect(user.current.isError).toBeTruthy()
    expect(user.current.isLoading).toBeFalsy()
    expect(user.current.user).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: user } = renderHook(useUser)

    expect(user.current.error).toBeUndefined()
    expect(user.current.isError).toBeFalsy()
    expect(user.current.isLoading).toBeTruthy()
    expect(user.current.user).toBeUndefined()
  })

  it('should be able to update a user when data is sent correctly', async () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'User name',
          email: 'user@email.com',
          current_billing_plan: 'PAID',
        },
      },
    })
    devopnessApiMock.users.updateUser.mockReturnValue({
      status: 204,
      success: true,
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: user } = renderHook(useUser)

    await act(() =>
      user.current.update(
        '1',
        {
          id: '1',
          name: 'User name updated',
          email: 'user@email.com',
          url_slug: 'user_slug',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.users.updateUser).toBeCalledTimes(1)
    expect(devopnessApiMock.users.updateUser).toBeCalledWith('1', {
      id: '1',
      name: 'User name updated',
      email: 'user@email.com',
      url_slug: 'user_slug',
    })
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should NOT be able to update a user when the user is not found in the API', async () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'User name',
          email: 'user@email.com',
          current_billing_plan: 'PAID',
        },
      },
    })
    devopnessApiMock.users.updateUser.mockRejectedValue({
      status: 404,
      success: false,
      error: {
        message: 'User not found',
      },
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: user } = renderHook(useUser)

    await act(() =>
      user.current.update(
        '1',
        {
          id: '1',
          name: 'User name updated',
          email: 'user@email.com',
          url_slug: 'user_slug',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.users.updateUser).toBeCalledTimes(1)
    expect(devopnessApiMock.users.updateUser).toBeCalledWith('1', {
      id: '1',
      name: 'User name updated',
      email: 'user@email.com',
      url_slug: 'user_slug',
    })
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })
})
