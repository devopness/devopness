import { renderHook } from '@testing-library/react'

import { useNotificationFeed } from './useNotificationFeed'

jest.mock('src/services/hooks/actions', () => ({
  useActions: jest.fn(),
}))

const useActionsMock = jest.requireMock('src/services/hooks/actions')
  .useActions as jest.Mock

const makeAction = (id: number, status: string) => ({
  id,
  status,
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
      1,
      8,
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
