import { useSelector, useDispatch } from 'react-redux'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useProviders = () => {
  const state = useSelector(state => state.providers) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProviders: () => dispatch(actionCreators.fetchProviders())
  }

  return {
    ...state,
    ...actions,
  }
}
