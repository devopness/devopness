import { act, renderHook } from '@testing-library/react'
import { isApiUnavailable } from 'src/services/devopness/apiAvailability'

import { useHandleApiMutate } from './handleApiMutate'

jest.mock('src/hooks/notification', () => ({
  useNotifications: () => ({
    notifyError: jest.fn(),
    notifySuccess: jest.fn(),
  }),
}))

/**
 * Mutations share the overlay with SWR reads. A refused connection during
 * create/update/delete must not fall through to a toast while the page stays up.
 */
describe('useHandleApiMutate', () => {
  it('dispatches the service-unavailable event for connection refused', async () => {
    const dispatchSpy = jest.spyOn(document, 'dispatchEvent')
    const { result } = renderHook(() => useHandleApiMutate())

    await act(async () => {
      await result.current.apiMutate(() =>
        Promise.reject({
          code: 'ERR_CONNECTION_REFUSED',
          message: 'Network Error',
        })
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
  })

  /**
   * 404 is a missing resource, not a platform outage.
   */
  it('does not mark the API unavailable for a 404', async () => {
    const { result } = renderHook(() => useHandleApiMutate())

    await act(async () => {
      await result.current.apiMutate(() =>
        Promise.reject({
          status: 404,
          message: 'Not found',
        })
      )
    })

    expect(isApiUnavailable()).toBe(false)
  })

  it('calls the error callback instead of the 404 event when handle404Locally is set', async () => {
    const dispatchSpy = jest.spyOn(document, 'dispatchEvent')
    dispatchSpy.mockClear()
    const onError = jest.fn()
    const { result } = renderHook(() => useHandleApiMutate())

    await act(async () => {
      await result.current.apiMutate(
        () => Promise.reject({ status: 404, message: 'Not found' }),
        jest.fn(),
        onError,
        { handle404Locally: true }
      )
    })

    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ status: 404 })
    )
    expect(dispatchSpy).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: '@devopness-404-API-Error' })
    )
  })
})
