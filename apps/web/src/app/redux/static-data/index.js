import { useSelector, useDispatch } from 'react-redux'

// Make easy to import all important ducks information
import * as actionCreators from './constants'
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useLanguageRuntimes = () => {
  const state = useSelector(state => state.staticData) // select duck from store
  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    fetchStaticData: () => dispatch(actionCreators.fetchStaticData())
  }

  return {
    ...state,
    ...actions,
  }
}
