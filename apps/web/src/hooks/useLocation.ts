import { useState, useEffect } from 'react'
import {
  globalHistory,
  HistoryListenerParameter,
  HistoryLocation,
  NavigateFn
} from '@reach/router'

export interface NavigateHistoryProps {
  location: HistoryLocation;
  navigate: NavigateFn;
}

const useLocation = () => {
  const initialState: NavigateHistoryProps = {
    location: globalHistory.location,
    navigate: globalHistory.navigate,
  }

  const [state, setState] = useState<NavigateHistoryProps>(initialState)

  useEffect(() => {
    const removeListener = globalHistory.listen(({ location }: HistoryListenerParameter) => {
      const newState = Object.assign({}, initialState, { location })
      setState(newState)
    })

    return () => {
      removeListener()
    }
  }, [])

  return state
}

export default useLocation
