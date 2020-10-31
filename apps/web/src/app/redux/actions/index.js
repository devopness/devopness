import { useSelector, useDispatch } from 'react-redux'
import { stopPolling, startPolling } from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useActions = () => {
  const state = useSelector(state => state.actions) // select duck from store
  const stateActions = state.actions
  const dispatch = useDispatch()

  const helpers = {
    getPendingFilteredActions: data => stateActions.filter(item => (
      item.status !== 'completed' && item.resource_type === data
    )),

    listCompletedServers: stateActions
      .filter(item => (
        item.resource_type === 'server' && item.status === 'completed'
      )),

    hasPendingServer: Boolean(stateActions
      .filter(item => (
        item.resource_type === 'server' && item.status === 'in-progress'
      )).length),

    getActionsByResourceType: (type) => {
      const filtedActions = stateActions.filter(action => (action.resource.type === type))
      return filtedActions
    }
  }

  const actions = { // set actions with dispatch
    stopPolling: () => dispatch(stopPolling()),
    startPolling: () => dispatch(startPolling()),
  }

  return {
    ...state,
    ...actions,
    ...helpers,
  }
}
