import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import { useActionsByResourceType } from './actionsByResource'

jest.mock('swr')
jest.mock('src/services/devopness/api')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

/**
 * Enough for the hook to render without running SWR's full fetch lifecycle.
 * Hook wiring is checked here; API routing is exercised through the fetcher.
 */
const defaultSwrReturn = {
  data: {
    data: [],
    pageCount: 0,
  },
  error: undefined,
  isValidating: false,
  mutate: jest.fn(),
  isLoading: false,
}

/**
 * Renders the hook with SWR stubbed, then exposes the fetcher SWR received.
 * We call the fetcher directly so these tests stay focused on cache-key shape
 * and API routing — not SWR re-fetch mechanics.
 */
function setupHook(hookArgs: Parameters<typeof useActionsByResourceType>[0]) {
  const listPipelineActions = jest.fn().mockResolvedValue({
    data: [],
    pageCount: 0,
  })
  const listActionsByTargetResourceType = jest.fn().mockResolvedValue({
    data: [],
    pageCount: 0,
  })
  const listActionsByResourceType = jest.fn().mockResolvedValue({
    data: [],
    pageCount: 0,
  })
  const listEnvironmentActions = jest.fn().mockResolvedValue({
    data: [],
    pageCount: 0,
  })
  const listEnvironmentActionsByResourceType = jest.fn().mockResolvedValue({
    data: [],
    pageCount: 0,
  })

  devopnessApiMock.pipelines.actions.listPipelineActions = listPipelineActions
  devopnessApiMock.actions.listActionsByTargetResourceType =
    listActionsByTargetResourceType
  devopnessApiMock.actions.listActionsByResourceType = listActionsByResourceType
  devopnessApiMock.environments.actions.listEnvironmentActions =
    listEnvironmentActions
  devopnessApiMock.environments.actions.listEnvironmentActionsByResourceType =
    listEnvironmentActionsByResourceType

  useSWRMock.mockReturnValue(defaultSwrReturn)

  renderHook(() => useActionsByResourceType(hookArgs))

  const swrKey = useSWRMock.mock.calls[0][0] as unknown[]
  const fetcher = useSWRMock.mock.calls[0][1] as (
    args: unknown[]
  ) => Promise<unknown>

  return {
    fetcher,
    listActionsByResourceType,
    listActionsByTargetResourceType,
    listEnvironmentActions,
    listEnvironmentActionsByResourceType,
    listPipelineActions,
    swrKey,
  }
}

describe('useActionsByResourceType', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('routes pipeline detail pages to listPipelineActions', async () => {
    const { fetcher, listPipelineActions, swrKey } = setupHook({
      resourceTypePlural: 'pipelines',
      resourceId: 7,
      environmentId: 42,
      page: 2,
    })

    expect(swrKey[0]).toBe('actions/pipeline/7?page=2')

    await fetcher(swrKey)

    expect(listPipelineActions).toHaveBeenCalledWith(7, 2)
  })

  it('routes target action lists to listActionsByTargetResourceType', async () => {
    const { fetcher, listActionsByTargetResourceType, swrKey } = setupHook({
      resourceTypePlural: 'servers',
      resourceId: 99,
      environmentId: 42,
      getTargets: true,
      page: 1,
    })

    await fetcher(swrKey)

    expect(listActionsByTargetResourceType).toHaveBeenCalledWith(
      99,
      'server',
      1
    )
  })

  it('routes single-resource pages to listActionsByResourceType', async () => {
    const { fetcher, listActionsByResourceType, swrKey } = setupHook({
      resourceTypePlural: 'servers',
      resourceId: 99,
      environmentId: 42,
      page: 1,
    })

    expect(swrKey[0]).toBe('actions/server/99?page=1')

    await fetcher(swrKey)

    expect(listActionsByResourceType).toHaveBeenCalledWith(99, 'server', 1)
  })

  it('routes environment-wide pages to listEnvironmentActions', async () => {
    const { fetcher, listEnvironmentActions, swrKey } = setupHook({
      resourceTypePlural: 'environments',
      resourceId: undefined,
      environmentId: 42,
      page: 1,
    })

    expect(swrKey[0]).toBe('actions/environment?page=1')

    await fetcher(swrKey)

    expect(listEnvironmentActions).toHaveBeenCalledWith(42, 1)
  })

  it('routes resource-type list pages to listEnvironmentActionsByResourceType', async () => {
    const { fetcher, listEnvironmentActionsByResourceType, swrKey } = setupHook(
      {
        resourceTypePlural: 'servers',
        resourceId: undefined,
        environmentId: 42,
        page: 3,
      }
    )

    expect(swrKey[0]).toBe('actions/server?page=3')

    await fetcher(swrKey)

    expect(listEnvironmentActionsByResourceType).toHaveBeenCalledWith(
      42,
      'server',
      3
    )
  })
})
