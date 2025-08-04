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

    const { result } = renderHook(() => useEnvironment(1))

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data?.id).toBe(1)
    expect(result.current.data?.name).toBe('Environment name')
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

    const { result } = renderHook(() => useEnvironment(1))

    expect(result.current.error?.message).toBe('Environment member not found')
    expect(result.current.error?.status).toBe(404)
    expect(result.current.isError).toBeTruthy()
    expect(result.current.isLoading).toBeFalsy()
    expect(result.current.data).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      isLoading: true,
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result } = renderHook(() => useEnvironment(1))

    expect(result.current.error).toBeUndefined()
    expect(result.current.isError).toBeFalsy()
    expect(result.current.isLoading).toBeTruthy()
    expect(result.current.data).toBeUndefined()
  })
})
