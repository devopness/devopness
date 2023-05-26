import '@testing-library/jest-dom'

import { act, renderHook } from '@testing-library/react-hooks'
import useSWR from 'swr'

import { ReduxProviderWrapper } from '../../../../tests/custom-render'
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
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
        actionId: 1,
      },
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })

    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon?.id).toBe(1)
    expect(daemon.current.daemon?.name).toBe('Daemon name')
    expect(daemon.current.actionId).toBe(1)
  })

  it('should be able to return a error', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: {
        message: 'Daemon not found',
        status: 404,
      },
      data: undefined,
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })

    expect(daemon.current.error.message).toBe('Daemon not found')
    expect(daemon.current.error.status).toBe(404)
    expect(daemon.current.isError).toBeTruthy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon).toBeUndefined()
    expect(daemon.current.actionId).toBeUndefined()
  })

  it('should be able to return is loading true', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })

    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })

    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeTruthy()
    expect(daemon.current.daemon).toBeUndefined()
    expect(daemon.current.actionId).toBeUndefined()
  })

  it('should not be able to return data without id', () => {
    useSWRMock.mockReturnValue({
      mutate: jest.fn(),
      isValidating: false,
      error: undefined,
      data: undefined,
    })
    devopnessApiMock.daemons.getDaemon.mockReturnValue()

    const { result: daemon } = renderHook(() => useDaemon(), {
      wrapper: ReduxProviderWrapper,
    })

    expect(devopnessApiMock.daemons.getDaemon).not.toBeCalled()
    expect(daemon.current.error).toBeUndefined()
    expect(daemon.current.isError).toBeFalsy()
    expect(daemon.current.isLoading).toBeFalsy()
    expect(daemon.current.daemon).toBeUndefined()
    expect(daemon.current.actionId).toBeUndefined()
  })

  it('should be able to create a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.environments.daemons.addEnvironmentDaemon.mockReturnValue({
      status: 201,
      success: true,
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })

    await act(() =>
      daemon.current.create(
        1,
        {
          name: 'Daemon',
          command: 'Command',
          process_count: 1,
          run_as_user: 'user',
          working_directory: '/directory',
          servers: [1],
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(
      devopnessApiMock.environments.daemons.addEnvironmentDaemon
    ).toBeCalledTimes(1)
    expect(
      devopnessApiMock.environments.daemons.addEnvironmentDaemon
    ).toBeCalledWith(1, {
      name: 'Daemon',
      command: 'Command',
      process_count: 1,
      run_as_user: 'user',
      working_directory: '/directory',
      servers: [1],
    })
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should not be able to create a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.environments.daemons.addEnvironmentDaemon.mockRejectedValue(
      {
        status: 404,
        success: false,
        message: 'Environment not found',
      }
    )
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })
    await act(() =>
      daemon.current.create(
        1,
        {
          name: 'Daemon',
          command: 'Command',
          process_count: 1,
          run_as_user: 'user',
          working_directory: '/directory',
          servers: [1],
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(
      devopnessApiMock.environments.daemons.addEnvironmentDaemon
    ).toBeCalledTimes(1)
    expect(
      devopnessApiMock.environments.daemons.addEnvironmentDaemon
    ).toBeCalledWith(1, {
      name: 'Daemon',
      command: 'Command',
      process_count: 1,
      run_as_user: 'user',
      working_directory: '/directory',
      servers: [1],
    })
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })

  it('should be able to update a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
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
      wrapper: ReduxProviderWrapper,
    })

    await act(() =>
      daemon.current.update(
        1,
        {
          id: 1,
          name: 'Daemon Edited',
          command: 'Command Edited',
          process_count: 2,
          run_as_user: 'user',
          working_directory: '/directory/path',
          servers: [1],
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.updateDaemon).toBeCalledTimes(1)
    expect(devopnessApiMock.daemons.updateDaemon).toBeCalledWith(1, {
      id: 1,
      name: 'Daemon Edited',
      command: 'Command Edited',
      process_count: 2,
      run_as_user: 'user',
      working_directory: '/directory/path',
      servers: [1],
    })
    expect(callbackSuccess).toBeCalledTimes(1)
    expect(callbackError).not.toBeCalled()
  })

  it('should not be able to update a daemon', async () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Daemon name',
        },
      },
    })
    devopnessApiMock.daemons.updateDaemon.mockRejectedValue({
      status: 404,
      success: false,
      message: 'Environment not found',
    })
    const callbackSuccess = jest.fn()
    const callbackError = jest.fn()
    const { result: daemon } = renderHook(() => useDaemon(1), {
      wrapper: ReduxProviderWrapper,
    })

    await act(() =>
      daemon.current.update(
        1,
        {
          id: 1,
          name: 'Daemon Edited',
          command: 'Command Edited',
          process_count: 2,
          run_as_user: 'user',
          working_directory: '/directory/path',
          servers: [1],
        },
        callbackSuccess,
        callbackError
      )
    )

    expect(devopnessApiMock.daemons.updateDaemon).toBeCalledTimes(1)
    expect(devopnessApiMock.daemons.updateDaemon).toBeCalledWith(1, {
      id: 1,
      name: 'Daemon Edited',
      command: 'Command Edited',
      process_count: 2,
      run_as_user: 'user',
      working_directory: '/directory/path',
      servers: [1],
    })
    expect(callbackSuccess).not.toBeCalled()
    expect(callbackError).toBeCalledTimes(1)
  })
})
