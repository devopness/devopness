import '@testing-library/jest-dom'

import { renderHook } from '@testing-library/react'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'
import {
  buildResourceTypeFilter,
  useActionsByResourceType,
} from './actionsByResource'

jest.mock('swr')
jest.mock('src/services/devopness/api')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.Mocked<typeof devopnessApi>

/**
 * Enough for the hook to render without running SWR's full fetch lifecycle.
 * Hook wiring is checked here; API behaviour is exercised through the fetcher.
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
 * and API calls — filter rules themselves live in buildResourceTypeFilter tests.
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

  devopnessApiMock.pipelines.actions.listPipelineActions = listPipelineActions
  devopnessApiMock.actions.listActionsByResourceType = listActionsByResourceType
  devopnessApiMock.actions.listActionsByTargetResourceType =
    listActionsByTargetResourceType
  devopnessApiMock.environments.actions.listEnvironmentActions =
    listEnvironmentActions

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
    listPipelineActions,
    swrKey,
  }
}

/** Pure filter mapping — no SWR or API mocks needed. */
describe('buildResourceTypeFilter', () => {
  it('scopes list pages by resource type only', () => {
    expect(buildResourceTypeFilter('server', undefined)).toEqual({
      resource_type: 'server',
    })
  })

  it('adds resource_id when the route is scoped to one resource', () => {
    expect(buildResourceTypeFilter('server', 99)).toEqual({
      resource_id: 99,
      resource_type: 'server',
    })
  })

  it('keeps environment-wide lists unfiltered', () => {
    expect(buildResourceTypeFilter('environment', undefined)).toBeUndefined()
  })

  it('returns undefined when resource type is unknown', () => {
    expect(buildResourceTypeFilter(undefined, undefined)).toBeUndefined()
  })
})

/**
 * Hook integration: SWR wiring + fetcher → API call.
 * Pipeline and target cases still assert older endpoints — see TODOs in `fetcher`.
 */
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

  it('calls listEnvironmentActions with a resource_type filter on resource list pages', async () => {
    const { fetcher, listEnvironmentActions, swrKey } = setupHook({
      resourceTypePlural: 'servers',
      resourceId: undefined,
      environmentId: 42,
      page: 3,
    })

    expect(swrKey[0]).toBe('actions/server?page=3')

    await fetcher(swrKey)

    expect(listEnvironmentActions).toHaveBeenCalledWith(42, 3, undefined, {
      resource_type: 'server',
    })
  })

  it('includes resource_id when the route is scoped to a single resource', async () => {
    const { fetcher, listEnvironmentActions, swrKey } = setupHook({
      resourceTypePlural: 'servers',
      resourceId: 99,
      environmentId: 42,
      page: 1,
    })

    expect(swrKey[0]).toBe('actions/server/99?page=1')

    await fetcher(swrKey)

    expect(listEnvironmentActions).toHaveBeenCalledWith(42, 1, undefined, {
      resource_id: 99,
      resource_type: 'server',
    })
  })

  it('keeps environment-wide action lists unfiltered', async () => {
    const { fetcher, listEnvironmentActions, swrKey } = setupHook({
      resourceTypePlural: 'environments',
      resourceId: undefined,
      environmentId: 42,
      page: 1,
    })

    expect(swrKey[0]).toBe('actions/environment?page=1')

    await fetcher(swrKey)

    expect(listEnvironmentActions).toHaveBeenCalledWith(
      42,
      1,
      undefined,
      undefined
    )
  })

  it('supports organization credential actions pages', async () => {
    const { fetcher, listActionsByResourceType, swrKey } = setupHook({
      resourceTypePlural: 'credentials',
      resourceId: 9038,
      environmentId: undefined,
      page: 1,
    })

    expect(swrKey[0]).toBe('actions/credential/9038?page=1')

    await fetcher(swrKey)

    expect(listActionsByResourceType).toHaveBeenCalledWith(
      9038,
      'credential',
      1
    )
  })
})
