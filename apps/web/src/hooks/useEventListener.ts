import { useEffect, useRef } from 'react'
import type { Unwrap } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

declare global {
  interface DocumentEventMap {
    /**
     * Event represents Devopness API has returned 402 <Project Limit Exceeded>
     *
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses}
     */
    '@devopness-402-API-Error': CustomEvent<{
      /** API response error message */
      message: string
    }>
    /**
     * Event represents Devopness API has returned 403 <Forbidden/Unauthorized>
     *
     * This event is dispatched on error when creating/updating a resource or
     * accessing a page the user does not have the required permissions
     *
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses}
     */
    '@devopness-403-API-Error': CustomEvent<{}>
    /**
     * Event represents Devopness API has returned 404 <Not Found>
     *
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses}
     */
    '@devopness-404-API-Error': CustomEvent<{}>
    /**
     * Event represents Devopness API has returned 500 <Server Error>
     *
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses}
     */
    '@devopness-500-API-Error': CustomEvent<{}>
    /**
     * Event represents the Devopness API cannot serve the app right now.
     *
     * Fired for HTTP 502/503/504 and for network failures such as
     * ERR_CONNECTION_REFUSED. `kind` selects overlay copy: only HTTP 503 is
     * "Maintenance Mode". This is a platform outage, not a missing resource,
     * so listeners must keep the overlay visible across route changes.
     *
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses}
     */
    '@devopness-503-API-Error': CustomEvent<{
      kind?: 'maintenance' | 'unreachable' | 'offline'
      httpStatus?: number
      code?: string
      detailMessage?: string
    }>
  }
}

/**
 * Custom hook that attaches event listeners to the document
 *
 * @param eventName CustomEvent name, declared on interface DocumentEventMap with prefix `@devopness-`
 * @param handler Event handler function, expects params declared on interface DocumentEventMap
 *                when undefined, no eventListener is added to document
 * @param options Options passed to document.{add,remove}EventListener methods
 */
function useEventListener<
  EventName extends Extract<keyof DocumentEventMap, `@devopness-${string}`>,
>(
  eventName: EventName,
  handler?: (
    event: Omit<DocumentEventMap[EventName], 'details'> & {
      detail: DocumentEventMap[EventName]['detail'] & {
        /** API error response date */
        timestamp: Date
      }
    }
  ) => void,
  options?: boolean | AddEventListenerOptions
) {
  const savedHandler = useRef(handler)

  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    /**
     * when handler is undefined,
     * no eventListener should be
     * added to document
     */
    if (!isDefined(savedHandler.current)) return

    const listener: typeof handler = (event) => {
      if (!savedHandler.current) {
        throw new Error('Event Handler is not defined')
      }

      savedHandler.current(event)
    }

    document.addEventListener(eventName, listener as EventListener, options)

    return () => {
      document.removeEventListener(
        eventName,
        listener as EventListener,
        options
      )
    }
  }, [eventName, options])

  /**
   * `document.dispatchEvent` with added types
   *
   * Validates CustomEvent.details type,
   * as declared on interface DocumentEventMap
   *
   * Dispatches new event using eventName prop
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/dispatchEvent | document.dispatchEvent}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/CustomEvent | CustomEvent}
   */
  const dispatchEvent = (
    detail?: Unwrap<
      Omit<Parameters<NonNullable<typeof handler>>[0]['detail'], 'timestamp'> &
        Partial<
          Pick<
            Parameters<NonNullable<typeof handler>>[0]['detail'],
            'timestamp'
          >
        >
    >
  ) => {
    document.dispatchEvent(
      new CustomEvent(eventName, {
        detail: {
          timestamp: new Date(),
          ...detail,
        },
      })
    )
  }

  return {
    dispatchEvent,
  }
}

export { useEventListener }
