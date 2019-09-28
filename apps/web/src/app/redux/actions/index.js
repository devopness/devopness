import { useSelector, useDispatch } from 'react-redux'
import { stopPolling, startPolling } from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useActions = () => {
  const state = useSelector(state => state.actions) // select duck from store
  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    stopPolling: data => dispatch(stopPolling()),
    startPolling: data => dispatch(startPolling()),
  }

  return {
    ...state,
    ...actions,
  }
}
