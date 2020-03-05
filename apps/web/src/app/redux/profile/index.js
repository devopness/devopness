import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { get } from 'lodash'

import { useNotifications, useNotificationWithEffect } from 'app/hooks/notification'

import {
  fetchProfile,
  fetchProviders,
  fetchRepositories,
  linkSocialProvider,
  setOnboardingFinished,
  checkOnboardingFinished,
  linkSocialProviderError,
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
  const { notifySuccess } = useNotifications()
  const { selectedProvider } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProfile: data => dispatch(fetchProfile(data)),
    fetchProviders: data => providers.map(provider => dispatch(fetchProviders(provider))),
    fetchRepositories: data => providers.map(provider => dispatch(fetchRepositories(provider))),
    linkSocialProvider: (provider, code) => dispatch(linkSocialProvider({ provider, code })),
    setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
    checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
  }

  useEffect(() => {
    const wasLinked = state.links.providers[state.selectedProvider]
    if (wasLinked) {
      notifySuccess(`Your ${state.selectedProvider} account was linked successfully!`)
      actions.fetchRepositories(state.selectedProvider) // reload repositories
    }
  }, [state.links.providers])

  useNotificationWithEffect(() => dispatch(linkSocialProviderError(null)), state.links.errors)

  return {
    selectedRepos: get(state, `repositories.providers.${selectedProvider}`),
    providerLink: get(state, `providers.links.${selectedProvider}`),
    ...state,
    ...actions,
  }
}
