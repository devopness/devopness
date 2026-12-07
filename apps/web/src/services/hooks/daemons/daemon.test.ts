import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react'
import useSWR from 'swr'
import { ContextProvidersWrapper } from 'tests-utils/custom-render'

import devopnessApi from '../../devopness/api'
import { useDaemon } from './daemon'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Daemon', () => {
  it('should be able to return a daemon', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon?.id).toBe(1)
    expect(daemon.current.daemon?.name).toBe('Daemon name')
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: {
        message: 'Daemon not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(daemon.current.error.message).toBe('Daemon not found')
    expect(daemon.current.error.status).toBe(404)
    expect(daemon.current.isError).toBeTruthy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeTruthy()
    expect(daemon.current.daemon).toBeUndefined()
  })

  it('should not be able to return data without id', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isLoading: false,
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    devopnessApiMock.daemons.getDaemon.mockReturnValue()

    const { result: daemon } = renderHook(() => useDaemon(), {
      wrapper: ContextProvidersWrapper,
    })

    expect(devopnessApiMock.daemons.getDaemon).not.toHaveBeenCalled()
    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon).toBeUndefined()
  })

  it('should be able to create a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.daemons.addEnvironmentDaemon.mockReturnValue({
      status: 201,
      success: true,
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      daemon.current.create(
        {
          environmentId: 1,
          name: 'Daemon',
          command: 'Command',
          process_count: 1,
          run_as_user: 'user',
          working_directory: '/directory',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.addEnvironmentDaemon).toHaveBeenCalledTimes(
      1
    )
    expect(devopnessApiMock.daemons.addEnvironmentDaemon).toHaveBeenCalledWith(
      1,
      {
        name: 'Daemon',
        command: 'Command',
        process_count: 1,
        run_as_user: 'user',
        working_directory: '/directory',
      }
    )
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to create a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.daemons.addEnvironmentDaemon.mockRejectedValue({
      status: 501,
      success: false,
      message: 'Server Error',
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })
    await act(() =>
      daemon.current.create(
        {
          environmentId: 1,
          name: 'Daemon',
          command: 'Command',
          process_count: 1,
          run_as_user: 'user',
          working_directory: '/directory',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.addEnvironmentDaemon).toHaveBeenCalledTimes(
      1
    )
    expect(devopnessApiMock.daemons.addEnvironmentDaemon).toHaveBeenCalledWith(
      1,
      {
        name: 'Daemon',
        command: 'Command',
        process_count: 1,
        run_as_user: 'user',
        working_directory: '/directory',
      }
    )
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })

  it('should be able to update a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.daemons.updateDaemon.mockReturnValue({
      status: 204,
      success: true,
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      daemon.current.update(
        {
          id: 1,
          name: 'Daemon Edited',
          command: 'Command Edited',
          process_count: 2,
          run_as_user: 'user',
          working_directory: '/directory/path',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.updateDaemon).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.daemons.updateDaemon).toHaveBeenCalledWith(1, {
      id: 1,
      name: 'Daemon Edited',
      command: 'Command Edited',
      process_count: 2,
      run_as_user: 'user',
      working_directory: '/directory/path',
    })
    expect(callbackSuccess).toHaveBeenCalledTimes(1)
    expect(callbackError).not.toHaveBeenCalled()
  })

  it('should not be able to update a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      isLoading: false,
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.daemons.updateDaemon.mockRejectedValue({
      status: 501,
      success: false,
      message: 'Server Error',
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ContextProvidersWrapper,
    })

    await act(() =>
      daemon.current.update(
        {
          id: 1,
          name: 'Daemon Edited',
          command: 'Command Edited',
          process_count: 2,
          run_as_user: 'user',
          working_directory: '/directory/path',
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.updateDaemon).toHaveBeenCalledTimes(1)
    expect(devopnessApiMock.daemons.updateDaemon).toHaveBeenCalledWith(1, {
      id: 1,
      name: 'Daemon Edited',
      command: 'Command Edited',
      process_count: 2,
      run_as_user: 'user',
      working_directory: '/directory/path',
    })
    expect(callbackSuccess).not.toHaveBeenCalled()
    expect(callbackError).toHaveBeenCalledTimes(1)
  })
})
