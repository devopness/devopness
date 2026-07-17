import { renderHook } from '@testing-library/react'

import { useNotificationFeed } from './useNotificationFeed'

jest.mock('src/services/hooks/actions', () => ({
  useActions: jest.fn(),
}))

const useActionsMock = jest.requireMock('src/services/hooks/actions')
  .useActions as jest.Mock

const makeAction = (
  id: number,
  status: string,
  {
    resourceId = id,
    createdAt = `2026-01-01T00:00:${String(id).padStart(2, '0')}.000Z`,
    type = 'deploy',
  }: { resourceId?: number; createdAt?: string; type?: string } = {}
) => ({
  id,
  status,
  type,
  created_at: createdAt,
  resource: { type: 'application', id: resourceId },
})

describe('useNotificationFeed', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('splits actions into failures and inProgress by status', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'failed'),
        makeAction(2, 'in-progress'),
        makeAction(3, 'queued'),
        makeAction(4, 'pending'),
        makeAction(5, 'completed'),
        makeAction(6, 'skipped'),
        makeAction(7, 'waiting'),
        makeAction(8, 'failed'),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      8,
      1,
    ])
    expect(result.current.inProgress.map((a) => a.id)).toEqual([
      2,
    ])
  })

  it('excludes completed, skipped, waiting, pending and queued actions from both groups', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'completed'),
        makeAction(2, 'skipped'),
        makeAction(3, 'waiting'),
        makeAction(4, 'pending'),
        makeAction(5, 'queued'),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures).toHaveLength(0)
    expect(result.current.inProgress).toHaveLength(0)
  })

  it.each([
    'queued',
    'pending',
    'waiting',
    'skipped',
  ])(
    'keeps a failed action visible when a newer action on the same resource is only %s (not a real resolution)',
    (nonTerminalStatus) => {
      useActionsMock.mockReturnValue({
        data: [
          makeAction(1, 'failed', {
            resourceId: 10,
            createdAt: '2026-01-01T00:00:00.000Z',
          }),
          makeAction(2, nonTerminalStatus, {
            resourceId: 10,
            createdAt: '2026-01-02T00:00:00.000Z',
          }),
        ],
        isLoading: false,
      })

      const { result } = renderHook(() => useNotificationFeed())

      expect(result.current.failures.map((a) => a.id)).toEqual([
        1,
      ])
    }
  )

  it('drops a failed action once its resource has a newer, non-failed action', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'failed', {
          resourceId: 10,
          createdAt: '2026-01-01T00:00:00.000Z',
        }),
        makeAction(2, 'completed', {
          resourceId: 10,
          createdAt: '2026-01-02T00:00:00.000Z',
        }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures).toHaveLength(0)
  })

  it('dedups inProgress the same way as failures: keeps only the latest in-progress action per resource', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'in-progress', {
          resourceId: 10,
          createdAt: '2026-01-01T00:00:00.000Z',
        }),
        makeAction(2, 'in-progress', {
          resourceId: 10,
          createdAt: '2026-01-02T00:00:00.000Z',
        }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.inProgress.map((a) => a.id)).toEqual([
      2,
    ])
  })

  it('breaks a created_at tie by id, not by array order', () => {
    const sameTimestamp = '2026-07-17T16:39:13.000000Z'

    useActionsMock.mockReturnValue({
      data: [
        // Listed first, but the LOWER id — if the pick were array-order-based
        // (first occurrence wins), this would incorrectly hide the failure below.
        makeAction(4, 'completed', {
          resourceId: 10,
          createdAt: sameTimestamp,
        }),
        makeAction(5, 'failed', {
          resourceId: 10,
          createdAt: sameTimestamp,
        }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    // id 5 > id 4 at the same timestamp, so the failed action (id 5) is
    // correctly treated as the more recent one despite being listed second.
    expect(result.current.failures.map((a) => a.id)).toEqual([
      5,
    ])
  })

  it('keeps a failed action when a newer action on the same resource is a different action type', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'failed', {
          resourceId: 10,
          createdAt: '2026-01-01T00:00:00.000Z',
          type: 'deploy',
        }),
        makeAction(2, 'completed', {
          resourceId: 10,
          createdAt: '2026-01-02T00:00:00.000Z',
          type: 'check_provisioned',
        }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      1,
    ])
  })

  it('does not crash on an action with no resource, and keeps it if failed', () => {
    useActionsMock.mockReturnValue({
      data: [
        {
          id: 1,
          status: 'failed',
          type: 'deploy',
          created_at: '2026-01-01T00:00:00.000Z',
          resource: undefined,
        },
        makeAction(2, 'failed', { resourceId: 10 }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual(
      expect.arrayContaining([
        1,
        2,
      ])
    )
  })

  it('keeps two different resource-less actions distinct, instead of collapsing them together', () => {
    useActionsMock.mockReturnValue({
      data: [
        {
          id: 1,
          status: 'failed',
          type: 'deploy',
          created_at: '2026-01-01T00:00:00.000Z',
          resource: undefined,
        },
        {
          id: 2,
          status: 'failed',
          type: 'deploy',
          created_at: '2026-01-02T00:00:00.000Z',
          resource: undefined,
        },
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      2,
      1,
    ])
  })

  it('treats a malformed created_at as the oldest, never letting it outrank a real failure', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'completed', {
          resourceId: 10,
          createdAt: 'not-a-date',
        }),
        makeAction(2, 'failed', {
          resourceId: 10,
          createdAt: '2026-01-02T00:00:00.000Z',
        }),
      ],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      2,
    ])
  })

  it('defaults to empty arrays when data is undefined', () => {
    useActionsMock.mockReturnValue({
      data: undefined,
      isLoading: true,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures).toEqual([])
    expect(result.current.inProgress).toEqual([])
    expect(result.current.isLoading).toBe(true)
  })

  it('passes isLoading through unchanged', () => {
    useActionsMock.mockReturnValue({
      data: [],
      isLoading: false,
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.isLoading).toBe(false)
  })

  it('fetches with fetch: true (always polling via the shared "actions" SWR key)', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })

    renderHook(() => useNotificationFeed())

    expect(useActionsMock).toHaveBeenCalledWith({ fetch: true })
  })
})
