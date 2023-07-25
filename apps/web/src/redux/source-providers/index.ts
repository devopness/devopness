import { useSelector, useDispatch } from 'react-redux'

import type { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../hooks/notification'
import type { InitialStateRoot } from '../type'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import epics from './epics'
import type { InitialStateProviders } from './reducer'
import reducer, { initialState } from './reducer'

export { epics, reducer, initialState }

// NOTE Increment when more providers are available
const providersList = [
  'github',
  'bitbucket',
  'gitlab',
]

// Setup redux hook
export const useSourceProviders = () => {
  const state = useSelector<InitialStateRoot, InitialStateProviders>(
    (state) => state.providers
  ) // select duck from store
  const { providers } = state

  const dispatch = useDispatch()

  const actions = {
    // set actions with dispatch
    fetchProviders: () => dispatch(actionCreators.fetchProviders()),
    fetchProviderById: (sourceProviderId: number) => {
      dispatch(actionCreators.fetchProviderById({ sourceProviderId }))
    },
    fetchProviderLink: () =>
      providersList.map((socialAccountProviderName) => {
        dispatch(
          actionCreators.fetchProviderLink({ socialAccountProviderName })
        )
      }),
    addSourceProvider: (
      provider: SdkModels.SourceProviderName,
      callback_code: string
    ) => {
      return dispatch(
        actionCreators.addSourceProvider({ provider, callback_code })
      )
    },
    deleteProviderById: (sourceProviderId: number) => {
      dispatch(actionCreators.deleteProviderById({ sourceProviderId }))
    },
    resetProvidersData: () => dispatch(actionCreators.resetProvidersData()),
    resetProvidersError: () => dispatch(actionCreators.resetProvidersError()),
    resetProvidersSuccess: () =>
      dispatch(actionCreators.resetProvidersSuccess()),
    resetOpenedProviderData: () =>
      dispatch(actionCreators.resetOpenedProviderData()),
    resetOpenedProviderError: () =>
      dispatch(actionCreators.resetOpenedProviderError()),
    resetOpenedProviderSuccess: () =>
      dispatch(actionCreators.resetOpenedProviderSuccess()),
    resetLinksError: () => dispatch(actionCreators.resetLinksError()),
    resetLinksSuccess: () => dispatch(actionCreators.resetLinksSuccess()),
    setProviders: (data: SdkModels.SourceProvider[]) =>
      dispatch(actionCreators.setProviders(data)),
    selectProvider: (providerId: number) =>
      dispatch(actionCreators.selectProvider(providerId)),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    () => actions.resetProvidersError(),
    providers.error,
    getTypeError(providers.error)
  )
  useNotificationWithEffect(
    () => actions.resetProvidersSuccess(),
    providers.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
