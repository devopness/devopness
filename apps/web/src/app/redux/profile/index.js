import { useSelector, useDispatch } from 'react-redux'
import { get } from 'lodash'

import {
  fetchProfile,
  fetchProviders,
  linkSocialProvider,
  setOnboardingFinished,
  checkOnboardingFinished,
  resetLinkSuccess,
  resetLinkError,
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
const providers = [
  'github',
  'bitbucket',
  'gitlab',
]

// Setup redux hook
export const useProfile = () => {
  const state = useSelector(state => state.profile) // select duck from store
  const { selectedProvider } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProfile: data => dispatch(fetchProfile(data)),
    fetchProviders: data => providers.map(provider => dispatch(fetchProviders(provider))),
    linkSocialProvider: (provider, code) => dispatch(linkSocialProvider({ provider, code })),
    setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
    checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
    resetLinkSuccess: data => dispatch(resetLinkSuccess()),
    resetLinkError: data => dispatch(resetLinkError()),
  }

  return {
    providerLink: get(state, `providers.links.${selectedProvider}`),
    ...state,
    ...actions,
  }
}
