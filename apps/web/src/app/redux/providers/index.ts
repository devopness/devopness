import { useSelector, useDispatch } from 'react-redux'
import { get } from 'lodash'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../../app/hooks/notification'

// Make easy to import all important ducks information
import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'
import { SdkModels } from '@devopness/sdk-js'

export {
  epics,
  reducer,
  initialState,
}

// NOTE Increment when more providers are available
const providersList = ['github', 'bitbucket', 'gitlab']

// Setup redux hook
export const useProviders = () => {
  const state = useSelector<InitialState, any>(state => state.providers) // select duck from store
  const { providers, selectedProvider } = state

  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    fetchProviders: () => dispatch(actionCreators.fetchProviders()),
    fetchProviderById: (sourceProviderId: number) => {
      dispatch(actionCreators.fetchProviderById({ sourceProviderId }))
    },
    fetchProviderLink: () => providersList.map((socialAccountProviderName) => {
      dispatch(actionCreators.fetchProviderLink({ socialAccountProviderName }))
    }),
    addSourceProvider: (provider: SdkModels.SourceProviderName, callback_code: string) => {
      return dispatch(actionCreators.addSourceProvider({ provider, callback_code }))
    },
    deleteProviderById: (sourceProviderId: number) => {
      dispatch(actionCreators.deleteProviderById({ sourceProviderId }))
    },
    setProviders: (data: SdkModels.SourceProvider[]) => dispatch(actionCreators.setProviders(data)),
    selectProvider: (providerId: number) => dispatch(actionCreators.selectProvider(providerId)),
    resetOpenedProvider: () => dispatch(actionCreators.resetOpenedProvider()),
    resetProviderData: () => dispatch(actionCreators.resetProviderData()),
    resetProviderError: () => dispatch(actionCreators.resetProviderError()),
    resetProviderSuccess: () => dispatch(actionCreators.resetProviderSuccess()),
    resetLinkError: () => dispatch(actionCreators.resetLinkError()),
    resetLinkSuccess: () => dispatch(actionCreators.resetLinkSuccess()),
  }

  const getTypeError = (error: any) => {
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
