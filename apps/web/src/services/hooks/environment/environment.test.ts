import '@testing-library/jest-dom'
import { renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import { useEnvironment } from './environment'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Environment', () => {
  it('should be able to return a environment', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Environment name',
        },
      },
    })

    const { result: environment } = renderHook(() => useEnvironment(1))

    expect(environment.current.error).toBeUndefined()
    expect(environment.current.isError).toBeFalsy()
    expect(environment.current.isLoading).toBeFalsy()
    expect(environment.current.environment?.id).toBe(1)
    expect(environment.current.environment?.name).toBe('Environment name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      isLoading: false,
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Environment member not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: environment } = renderHook(() => useEnvironment(1))

    expect(environment.current.error.message).toBe(
      'Environment member not found'
    )
    expect(environment.current.error.status).toBe(404)
    expect(environment.current.isError).toBeTruthy()
    expect(environment.current.isLoading).toBeFalsy()
    expect(environment.current.environment).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: environment } = renderHook(() => useEnvironment(1))

    expect(environment.current.error).toBeUndefined()
    expect(environment.current.isError).toBeFalsy()
    expect(environment.current.isLoading).toBeTruthy()
    expect(environment.current.environment).toBeUndefined()
  })
})
