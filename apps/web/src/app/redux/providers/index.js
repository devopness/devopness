import { useSelector, useDispatch } from 'react-redux'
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

// Setup redux hook
export const useProviders = () => {
  const state = useSelector(state => state.providers) // select duck from store
  const { providers } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProviders: () => dispatch(actionCreators.fetchProviders()),
    fetchProviderById: (sourceProviderId) => dispatch(actionCreators.fetchProviderById(sourceProviderId)),
    deleteProviderById: (sourceProviderId) => dispatch(actionCreators.deleteProviderById(sourceProviderId)),
    resetProviderData: () => dispatch(actionCreators.resetProviderData()),
    resetProviderError: () => dispatch(actionCreators.resetProviderError()),
    resetProviderSuccess: () => dispatch(actionCreators.resetProviderSuccess()),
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
    ...state,
    ...actions,
  }
}
