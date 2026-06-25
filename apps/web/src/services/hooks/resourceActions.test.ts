import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

import devopnessApi from '../devopness/api'
import { useResourceActions } from './resourceActions'

jest.mock('src/services/devopness/api')
jest.mock('src/services/hooks/handleApiMutate')

const devopnessApiMock = devopnessApi as jest.MockedFunction<any>
const useHandleApiMutateMock = useHandleApiMutate as jest.MockedFunction<
  typeof useHandleApiMutate
>

describe('useResourceActions', () => {
  const mockApiMutate = jest.fn()

  beforeEach(() => {
    jest.resetAllMocks()
    mockApiMutate.mockImplementation(async (fetcher) => fetcher())
    useHandleApiMutateMock.mockReturnValue({
      apiMutate: mockApiMutate,
      isMutating: false,
    })
  })

  it('forwards trigger_comment to daemon deploy actions', async () => {
    devopnessApiMock.daemons.deployDaemon = jest.fn().mockResolvedValue({
      status: 200,
      success: true,
    })

    const { result } = renderHook(() =>
      useResourceActions({
        environmentId: 2,
        resourceId: 1812,
        resourceTypePlural: 'daemons',
      })
    )

    await result.current.create({
      operation: 'deploy',
      servers: [
        2443,
      ],
      trigger_comment: 'Deploying daemon with comment',
    })

    expect(devopnessApiMock.daemons.deployDaemon).toHaveBeenCalledWith(1812, {
      environment_id: 2,
      servers: [
        2443,
      ],
      trigger_comment: 'Deploying daemon with comment',
    })
  })
})
