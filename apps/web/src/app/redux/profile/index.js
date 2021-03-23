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
export const useProfile = () => {
  const state = useSelector(state => state.profile) // select duck from store

  const dispatch = useDispatch()
  const actions = {
    // set actions with dispatch
    fetchProfile: () => dispatch(actionCreators.fetchProfile()),
    setOnboardingFinished: (data) =>
      dispatch(actionCreators.setOnboardingFinished(data)),
    checkOnboardingFinished: (data) =>
      dispatch(actionCreators.checkOnboardingFinished(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
