import { useSelector, useDispatch } from 'react-redux'
import { connectDuck } from 'app/helpers/redux'

import {
  fetchProfile,
  setOnboardingFinished,
  checkOnboardingFinished,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  fetchProfile: data => dispatch(fetchProfile(data)),
  setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
  checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
})

export default connectDuck('profile', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useProfile = () => {
  const state = useSelector(state => state.profile) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProfile: data => dispatch(fetchProfile(data)),
    setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
    checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
