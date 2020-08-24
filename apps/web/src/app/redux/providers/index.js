import { useSelector, useDispatch } from 'react-redux'
import { get } from 'lodash'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from 'app/hooks/notification'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// NOTE Increment when more providers are available
const providersList = ['github', 'bitbucket', 'gitlab']

// Setup redux hook
export const useProviders = () => {
  const state = useSelector(state => state.providers) // select duck from store
  const { providers, selectedProvider } = state

  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    fetchProviders: () => dispatch(actionCreators.fetchProviders()),
    fetchProviderById: (sourceProviderId) => dispatch(actionCreators.fetchProviderById(sourceProviderId)),
    deleteProviderById: (sourceProviderId) => dispatch(actionCreators.deleteProviderById(sourceProviderId)),
    resetProviderData: () => dispatch(actionCreators.resetProviderData()),
    resetProviderError: () => dispatch(actionCreators.resetProviderError()),
    resetProviderSuccess: () => dispatch(actionCreators.resetProviderSuccess()),
    resetLinkError: () => dispatch(actionCreators.resetLinkError()),
    resetLinkSuccess: () => dispatch(actionCreators.resetLinkSuccess()),
    fetchProviderLink: () => providersList.map(provider => dispatch(actionCreators.fetchProviderLink(provider))),
    addSourceProvider: (provider, callback_code) => dispatch(actionCreators.addSourceProvider({ provider, callback_code })),
    setProviders: data => dispatch(actionCreators.setProviders(data)),
    selectProvider: data => dispatch(actionCreators.selectProvider(data)),
    resetOpenedProvider: () => dispatch(actionCreators.resetOpenedProvider()),
  }

  const getTypeError = (error) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetProviderError(), providers.error, getTypeError(providers.error))
  useNotificationWithEffect(() => actions.resetProviderSuccess(), providers.success, 'success')

  return {
    providerLink: get(state, `providers.links.${selectedProvider}`),
    ...state,
    ...actions,
  }
}
