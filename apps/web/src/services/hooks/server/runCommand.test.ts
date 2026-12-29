import { renderHook } from '@testing-library/react'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

import { useRunCommandServer } from './runCommand'

jest.mock('src/services/devopness/api')
jest.mock('src/services/hooks/handleApiMutate')

const apiMutateMock = jest.fn()
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>
const devopnessApiMock = devopnessApi as jest.Mocked<any>

describe('useRunCommandServer', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    apiMutateMock.mockImplementation(async (fetcher, onSuccess, onError) => {
      try {
        const result = await fetcher()
        await onSuccess?.(result)
      } catch (error) {
        onError?.(error)
      }
    })
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: apiMutateMock,
      isMutating: false,
    } as unknown as ReturnType<typeof useHandleApiMutate>)
    devopnessApiMock.servers = {
      runCommandServer: jest.fn(),
    }
  })

  it('sends the selected user and command through the SDK', async () => {
    const response = { status: 204, actionId: 42 }
    devopnessApiMock.servers.runCommandServer.mockResolvedValue(response)
    const onSuccess = jest.fn()

    const { result } = renderHook(() => useRunCommandServer())
    await result.current.run(
      7,
      {
        command: 'df -h',
        run_as_user: 'devopness',
        trigger_comment: 'Disk check',
      },
      onSuccess
    )

    expect(devopnessApiMock.servers.runCommandServer).toHaveBeenCalledWith(7, {
      command: 'df -h',
      run_as_user: 'devopness',
      trigger_comment: 'Disk check',
    })
    expect(onSuccess).toHaveBeenCalledWith(response)
  })

  it('defaults to the devopness user when no user is given', async () => {
    devopnessApiMock.servers.runCommandServer.mockResolvedValue({
      status: 204,
      actionId: 43,
    })

    const { result } = renderHook(() => useRunCommandServer())
    await result.current.run(7, { command: 'id -un' })

    expect(devopnessApiMock.servers.runCommandServer).toHaveBeenCalledWith(7, {
      command: 'id -un',
      run_as_user: 'devopness',
      trigger_comment: undefined,
    })
  })

  it('forwards API errors to the error callback', async () => {
    const apiError = { status: 422, message: 'Invalid command' }
    devopnessApiMock.servers.runCommandServer.mockRejectedValue(apiError)
    const onError = jest.fn()

    const { result } = renderHook(() => useRunCommandServer())
    await result.current.run(7, { command: 'bad' }, undefined, onError)

    expect(onError).toHaveBeenCalledWith(apiError)
  })
})
