import { useSelector, useDispatch } from 'react-redux'
import * as actionCreators from './constants'
import { resetState } from '../../../redux/constants'
// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'

export {
  reducer,
  initialState,
}

// Setup redux hook
export const useRoutes = () => {
  const state = useSelector(state => state.routes) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setPath: path => dispatch(actionCreators.setPath(path)),
    resetRoot: () => dispatch(resetState()),
  }

  return {
    ...state,
    ...actions,
  }
}
