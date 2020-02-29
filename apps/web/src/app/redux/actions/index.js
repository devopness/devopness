import { last } from 'lodash'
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
      item.status !== 'completed' && item.resource_entity === data
    )),

    listCompletedServers: stateActions
      .filter(item => (
        item.resource_entity === 'server' && item.status === 'completed'
      )),

    hasPendingServer: Boolean(stateActions
      .filter(item => (
        item.resource_entity === 'server' && item.status === 'in-progress'
      )).length),

    getFilteredActionsByResource: data => { // TODO get action by server
      const filtedActions = stateActions.filter(item => (item.resource_entity === data))
      return last(filtedActions)
    }
  }

  const actions = { // set actions with dispatch
    stopPolling: data => dispatch(stopPolling()),
    startPolling: data => dispatch(startPolling()),
  }

  return {
    ...state,
    ...actions,
    ...helpers,
  }
}
