import { useSelector, useDispatch } from 'react-redux'

import {
  fetchProfile,
  fetchProviders,
  fetchRepositories,
  setOnboardingFinished,
  checkOnboardingFinished,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// NOTE Increment when more providers are available
const providers = ['github']

// Setup redux hook
export const useProfile = () => {
  const state = useSelector(state => state.profile) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProfile: data => dispatch(fetchProfile(data)),
    fetchProviders: data => providers.map(provider => dispatch(fetchProviders(provider))),
    fetchRepositories: data => providers.map(provider => dispatch(fetchRepositories(provider))),
    setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
    checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
