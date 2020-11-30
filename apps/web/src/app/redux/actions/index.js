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
export const useActions = () => {
  const state = useSelector(state => state.actions) // select duck from store
  const dispatch = useDispatch()

  const helpers = {
    getPendingFilteredActions: (type) => {
      if (state.actions && type) {
        const results = state.actions.data
          .filter(item => (
            item.status !== 'completed' && item.resource.type === type
          ))

        return results
      }

      return []
    },
    listCompletedServers: () => {
      if (state.actions.data) {
        const results = state.actions.data
          .filter(item => (
            item.resource.type === 'server' && item.status === 'completed'
          ))

        return results
      }

      return []
    },
    hasPendingServer: () => {
      if (state.actions.data) {
        const results = state.actions.data
          .filter(item => (
            item.resource.type === 'server' && item.status === 'in-progress'
          ))

        return Boolean(results.length)
      }

      return false
    },
    getActionsByResourceType: (type) => {
      if (state.actions.data && type) {
        const results = state.actions.data.filter(action => (action.resource.type === type))
        return results
      }

      return []
    }
  }

  const actions = { // set actions with dispatch
    stopPolling: () => dispatch(actionCreators.stopPolling()),
    startPolling: () => dispatch(actionCreators.startPolling()),
    startPollingOpenedAction: (actionId) => dispatch(actionCreators.startPollingOpenedAction(actionId)),
    stopPollingOpenedAction: () => dispatch(actionCreators.stopPollingOpenedAction()),
    resetOpenedAction: () => dispatch(actionCreators.resetOpenedAction()),
  }

  return {
    ...state,
    ...actions,
    ...helpers,
  }
}
