import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useUser } from './user'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('User', () => {
  it('should be able to return current user', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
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
      mutate: jest.fn(),
      isLoading: false,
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
      mutate: jest.fn(),
      isLoading: false,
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
})
