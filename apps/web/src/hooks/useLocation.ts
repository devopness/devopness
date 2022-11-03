import { useState, useEffect } from 'react'

import {
  globalHistory,
  navigate,
  HistoryListenerParameter,
  HistoryLocation,
  NavigateOptions,
} from '@reach/router'

import { Analytics } from 'src/helpers/Analytics'

export interface HistoryLocationProps extends HistoryLocation {
  state: {
    previous_href?: string
    previous_pathname?: string
    previous_search?: string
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
      Analytics.trackPageView(to)
      if (isNaN(Number(to))) {
        const newOptions = {
          ...options,
          state: {
            ...options?.state,
            previous_href: globalHistory.location.href,
            previous_pathname: globalHistory.location.pathname,
            previous_search: globalHistory.location.search,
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
