import { act, renderHook } from '@testing-library/react'
import { isApiUnavailable } from 'src/services/devopness/apiAvailability'

import { useGlobalConfig } from './useGlobalConfiguration'

jest.mock('src/services/clerk/auth', () => ({
  useAuth: () => ({
    isLogged: true,
    isLoaded: true,
    getToken: jest.fn(),
    logout: jest.fn(),
  }),
}))

/**
 * SWR's global onError is the choke point for every private-route GET.
 * These tests lock that connection refused raises the overlay and does not retry.
 */
describe('useGlobalConfig API outage handling', () => {
  it('marks the API unavailable and dispatches the overlay event on connection refused', async () => {
    const dispatchSpy = jest.spyOn(document, 'dispatchEvent')
    const { result } = renderHook(() => useGlobalConfig())

    await act(async () => {
      await result.current.onError?.(
        {
          code: 'ERR_CONNECTION_REFUSED',
          message: 'Network Error',
        },
        '/organizations',
        undefined as never
      )
    })

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: '@devopness-503-API-Error',
      })
    )
    const dispatched = dispatchSpy.mock.calls
      .map(([event]) => event as CustomEvent)
      .find((event) => event.type === '@devopness-503-API-Error')
    expect(dispatched?.detail).toMatchObject({
      kind: 'unreachable',
      code: 'ERR_CONNECTION_REFUSED',
    })
    expect(isApiUnavailable()).toBe(true)
    expect(result.current.isPaused?.()).toBe(true)
  })

  it('does not schedule retries for an unreachable API', () => {
    const revalidate = jest.fn()
    const { result } = renderHook(() => useGlobalConfig())

    result.current.onErrorRetry?.(
      { code: 'ERR_NETWORK', message: 'Network Error' },
      '/organizations',
      undefined as never,
      revalidate,
      { retryCount: 0, dedupe: true }
    )

    expect(revalidate).not.toHaveBeenCalled()
  })
})
