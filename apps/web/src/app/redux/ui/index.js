import { useSelector, useDispatch } from 'react-redux'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'

export {
  reducer,
  initialState,
}

// Setup redux hook
export const useUI = () => {
  const state = useSelector(state => state.ui) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setAppDeployDialog: bool => dispatch(actionCreators.setAppDeployDialog(bool)),
    setAnchorEditApp: anchor => dispatch(actionCreators.setAnchorEditApp(anchor)),
    setDeleteDialog: bool => dispatch(actionCreators.setDeleteDialog(bool))
  }

  return {
    ...state,
    ...actions,
  }
}
