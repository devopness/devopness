import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'

import { useNotificationWithEffect } from 'app/hooks/notification'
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
export const useNetwork = () => {
  const state = useSelector(state => state.network) // select duck from store
  const { openedProject } = useProjects()

  const { network } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setNetworkRules: data => dispatch(actionCreators.setNetworkRules(data)),
    addNetworkRule: data => dispatch(actionCreators.addNetworkRule({ data, projectId: openedProject.id })),
    fetchNetworkRulesByProjectId: () => dispatch(actionCreators.fetchNetworkRulesByProjectId(openedProject.id)),
    deleteNetworkRule: ruleId => dispatch(actionCreators.deleteNetworkRule(ruleId)),
    resetNetworkRulesError: data => dispatch(actionCreators.resetNetworkRulesError({ data })),
    resetNetwrokRulesSuccess: data => dispatch(actionCreators.resetNetwrokRulesSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetNetworkRulesError(), network.error)
  useNotificationWithEffect(() => actions.resetNetwrokRulesSuccess(), network.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
