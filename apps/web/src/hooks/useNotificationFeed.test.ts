import { renderHook } from '@testing-library/react'

import { useNotificationFeed } from './useNotificationFeed'

jest.mock('src/services/hooks/actions', () => ({
  useActions: jest.fn(),
}))
jest.mock('src/services/hooks/userTeamInvitations', () => ({
  useUserTeamInvitations: jest.fn(),
}))
jest.mock('src/services/hooks/user/userBilling', () => ({
  useUserBilling: jest.fn(),
}))
jest.mock('swr', () => ({
  mutate: jest.fn(),
}))

const useActionsMock = jest.requireMock('src/services/hooks/actions')
  .useActions as jest.Mock
const useUserTeamInvitationsMock = jest.requireMock(
  'src/services/hooks/userTeamInvitations'
).useUserTeamInvitations as jest.Mock
const useUserBillingMock = jest.requireMock(
  'src/services/hooks/user/userBilling'
).useUserBilling as jest.Mock
const mutateGlobalMock = jest.requireMock('swr').mutate as jest.Mock

const makeUserBilling = (limit: number, remaining: number) => ({
  data: {
    active_subscription: {
      current_balance: {
        credits: { limit, remaining },
        billing_period_ends_at: '2026-08-01T00:00:00.000Z',
      },
    },
  },
})

const makeInvitation = (id: string, status: string) => ({
  id,
  status,
  created_at: '2026-01-01T00:00:00.000Z',
})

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
    useUserTeamInvitationsMock.mockReturnValue({
      data: [],
      isLoading: false,
      mutate: jest.fn(),
    })
    useUserBillingMock.mockReturnValue({ data: undefined })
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

  it('includes only pending invitations, excluding accepted/expired/rejected/active', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserTeamInvitationsMock.mockReturnValue({
      data: [
        makeInvitation('1', 'pending'),
        makeInvitation('2', 'accepted'),
        makeInvitation('3', 'expired'),
        makeInvitation('4', 'rejected'),
        makeInvitation('5', 'active'),
      ],
      isLoading: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.invitations.map((i) => i.id)).toEqual([
      '1',
    ])
  })

  it('leaves failures/inProgress unaffected by invitation data', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'failed'),
      ],
      isLoading: false,
    })
    useUserTeamInvitationsMock.mockReturnValue({
      data: [
        makeInvitation('1', 'pending'),
      ],
      isLoading: false,
      mutate: jest.fn(),
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      1,
    ])
  })

  it('is loading until both actions and invitations resolve', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: true })
    useUserTeamInvitationsMock.mockReturnValue({
      data: [],
      isLoading: false,
      mutate: jest.fn(),
    })

    const { result: r1 } = renderHook(() => useNotificationFeed())
    expect(r1.current.isLoading).toBe(true)

    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserTeamInvitationsMock.mockReturnValue({
      data: [],
      isLoading: true,
      mutate: jest.fn(),
    })

    const { result: r2 } = renderHook(() => useNotificationFeed())
    expect(r2.current.isLoading).toBe(true)
  })

  it('requests up to 100 pending invitations, so the badge/panel is not silently truncated at the servers default page size', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })

    renderHook(() => useNotificationFeed())

    expect(useUserTeamInvitationsMock).toHaveBeenCalledWith({ perPage: 100 })
  })

  it('mutateInvitations revalidates every team-invitations SWR entry, not just its own page', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })

    const { result } = renderHook(() => useNotificationFeed())
    result.current.mutateInvitations()

    expect(mutateGlobalMock).toHaveBeenCalledTimes(1)
    const matchesKey = mutateGlobalMock.mock.calls[0][0]

    // Its own (no page/perPage) key and the /profile/teams/invitations
    // page's own (explicitly paginated) key must both match...
    expect(
      matchesKey([
        undefined,
        100,
        '/profile/team-invitations?page=undefined&perPage=100',
      ])
    ).toBe(true)
    expect(
      matchesKey([
        1,
        20,
        '/profile/team-invitations?page=1&perPage=20',
      ])
    ).toBe(true)
    // ...but unrelated SWR keys must not.
    expect(matchesKey('users/current')).toBe(false)
    expect(
      matchesKey([
        1,
        20,
        '/profile/teams?page=1&perPage=20',
      ])
    ).toBe(false)
  })

  it('has no credit warning below the 80% usage threshold', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserBillingMock.mockReturnValue(makeUserBilling(1000, 300)) // 70% used

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.creditWarning).toBeNull()
  })

  it.each([
    [
      80,
      'warning',
    ],
    [
      94,
      'warning',
    ],
    [
      95,
      'critical',
    ],
    [
      100,
      'critical',
    ],
  ])('flags %i%% credit usage as %s', (usedPercentage, expectedSeverity) => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserBillingMock.mockReturnValue(
      makeUserBilling(100, 100 - usedPercentage)
    )

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.creditWarning?.creditWarning.severity).toEqual(
      expectedSeverity
    )
  })

  it('leaves failures/inProgress/invitations unaffected by credit-warning data', () => {
    useActionsMock.mockReturnValue({
      data: [
        makeAction(1, 'failed'),
      ],
      isLoading: false,
    })
    useUserBillingMock.mockReturnValue(makeUserBilling(100, 0)) // 100% used

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.failures.map((a) => a.id)).toEqual([
      1,
    ])
    expect(result.current.creditWarning?.creditWarning.severity).toEqual(
      'critical'
    )
  })

  it('is not affected by a missing or zero-limit subscription', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserBillingMock.mockReturnValue({
      data: { active_subscription: null },
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.creditWarning).toBeNull()
  })

  it('does not include billing in isLoading — a slow/failed billing fetch must not block the rest of the panel', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserTeamInvitationsMock.mockReturnValue({
      data: [],
      isLoading: false,
      mutate: jest.fn(),
    })
    useUserBillingMock.mockReturnValue({ data: undefined, isLoading: true })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.isLoading).toBe(false)
  })

  it('requests billing data with no refreshInterval override, and revalidateOnFocus disabled', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })

    renderHook(() => useNotificationFeed())

    expect(useUserBillingMock).toHaveBeenCalledWith({
      revalidateOnFocus: false,
    })
  })

  it('treats a missing remaining balance as "unknown", not as fully used', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    useUserBillingMock.mockReturnValue({
      data: {
        active_subscription: {
          current_balance: {
            credits: { limit: 1000 }, // remaining omitted
            billing_period_ends_at: '2026-08-01T00:00:00.000Z',
          },
        },
      },
    })

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.creditWarning).toBeNull()
  })

  it('never lets the displayed percentage disagree with the severity threshold it triggered', () => {
    useActionsMock.mockReturnValue({ data: [], isLoading: false })
    // Raw usage is 94.9%, which rounds to 95 for display — severity must be
    // decided off that same rounded value, not the raw one, or a "critical"
    // percentage could show up under a "warning" badge.
    useUserBillingMock.mockReturnValue(makeUserBilling(1000, 51))

    const { result } = renderHook(() => useNotificationFeed())

    expect(result.current.creditWarning?.creditWarning.severity).toEqual(
      'critical'
    )
  })
})
