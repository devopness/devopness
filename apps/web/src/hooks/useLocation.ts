import { useState, useEffect } from 'react'

import type {
  HistoryListenerParameter,
  HistoryLocation,
  NavigateOptions,
} from '@reach/router'
import { globalHistory, navigate } from '@reach/router'
import path from 'path'

export type HistoryLocationProps<T extends {} = {}> = Omit<
  HistoryLocation,
  'state'
> & {
  state?: {
    previous_href?: string
    previous_pathname?: string
    previous_search?: string
    previous_title?: string
  }
} & { state?: T }

export interface NavigateHistoryProps<T extends {} = {}> {
  location: HistoryLocationProps<T>
  navigate: (
    to: string | number,
    options?: NavigateOptions<T> | undefined
  ) => Promise<void>
}

const useLocation = <T extends {}>() => {
  const getPreviousLevelPathname = (pathname: string) => {
    const pathArray = pathname.split('/')
    pathArray.pop()
    return pathArray.join('/')
  }

  const initialState: NavigateHistoryProps<T> = {
    location: globalHistory.location,
    navigate: (to: any, options?: NavigateOptions<T>) => {
      // Normalizes paths for '..', for case that 'to' have some slashes like 'to="../"'.
      if (path.relative('.', to) === path.relative('.', '..')) {
        const newOptions = {
          ...options,
          state: {
            ...options?.state,
            previous_href: globalHistory.location.href,
            previous_pathname: globalHistory.location.pathname,
            previous_search: globalHistory.location.search,
            previous_title: document.title,
          },
        }
        return navigate(
          getPreviousLevelPathname(globalHistory.location.pathname),
          newOptions
        )
      }
      if (isNaN(Number(to))) {
        const newOptions = {
          ...options,
          state: {
            ...options?.state,
            previous_href: globalHistory.location.href,
            previous_pathname: globalHistory.location.pathname,
            previous_search: globalHistory.location.search,
            previous_title: document.title,
          },
        }
        return navigate(to, newOptions)
      }
      return navigate(to)
    },
  }

  const [
    state,
    setState,
  ] = useState(initialState)

  useEffect(() => {
    const removeListener = globalHistory.listen(
      ({ location }: HistoryListenerParameter) => {
        const newState = Object.assign({}, initialState, {
          location,
        })
        setState(newState)
      }
    )

    return () => {
      removeListener()
    }
  }, [])

  return state
}

export default useLocation
