import { useState, useEffect } from 'react'

import {
  globalHistory,
  navigate,
  HistoryListenerParameter,
  HistoryLocation,
  NavigateOptions,
} from '@reach/router'

export type HistoryLocationProps = Omit<HistoryLocation, 'state'> & {
  state?: {
    previous_href?: string
    previous_pathname?: string
    previous_search?: string
    previous_title?: string
  }
}

export interface NavigateHistoryProps {
  location: HistoryLocationProps
  navigate: (
    to: string | number,
    options?: NavigateOptions<{}> | undefined
  ) => Promise<void>
}

const useLocation = () => {
  const initialState: NavigateHistoryProps = {
    location: globalHistory.location,
    navigate: (to: any, options?: NavigateOptions<{}>) => {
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

  const [state, setState] = useState<NavigateHistoryProps>(initialState)

  useEffect(() => {
    const removeListener = globalHistory.listen(
      ({ location }: HistoryListenerParameter) => {
        const newState = Object.assign({}, initialState, { location })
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
