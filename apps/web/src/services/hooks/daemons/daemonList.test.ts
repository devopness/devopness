import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import { useDaemons } from './daemonList'

jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>

describe('Daemon', () => {
  it('should be able to return a daemon', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: [
          {
            id: 1,
            name: 'Daemon name',
          },
        ],
      },
    })

    const { result: daemonList } = renderHook(() =>
      useDaemons({
        environmentId: 1,
      })
    )

    expect(daemonList.current.error).toBeUndefined()
    expect(daemonList.current.isError).toBeFalsy()
    expect(daemonList.current.isLoading).toBeFalsy()
    expect(daemonList.current.data).toHaveLength(1)
    expect(daemonList.current.data.at(0)?.id).toBe(1)
    expect(daemonList.current.data.at(0)?.name).toBe('Daemon name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Internal server error',
        status: 500,
      },
      data: undefined,
    })

    const { result: daemonList } = renderHook(() =>
      useDaemons({
        environmentId: 1,
      })
    )

    expect(daemonList.current.error?.message).toBe('Internal server error')
    expect(daemonList.current.error?.status).toBe(500)
    expect(daemonList.current.isError).toBeTruthy()
    expect(daemonList.current.isLoading).toBeFalsy()
    expect(daemonList.current.data.length).toBe(0)
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: daemonList } = renderHook(() =>
      useDaemons({
        environmentId: 1,
      })
    )

    expect(daemonList.current.error).toBeUndefined()
    expect(daemonList.current.isError).toBeFalsy()
    expect(daemonList.current.isLoading).toBeTruthy()
    expect(daemonList.current.data.length).toBe(0)
  })
})
