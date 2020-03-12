import { useSelector, useDispatch } from 'react-redux'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'

export {
  reducer,
  initialState,
}

// Setup redux hook
export const useProviders = () => {
  const state = useSelector(state => state.providers) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setProviders: data => dispatch(actionCreators.setProviders(data)),
    selectProvider: data => dispatch(actionCreators.selectProvider(data)),
    resetOpenedProvider: () => dispatch(actionCreators.resetOpenedProvider())
  }

  return {
    ...state,
    ...actions,
  }
}
