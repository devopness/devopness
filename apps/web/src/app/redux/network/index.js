import { useSelector, useDispatch } from 'react-redux'
import { useParams } from '@reach/router'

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
  const { projectId } = useParams()

  const { network } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setNetworkRules: data => dispatch(actionCreators.setNetworkRules(data)),
    addNetworkRule: data => dispatch(actionCreators.addNetworkRule({ data, projectId: projectId })),
    fetchNetworkRulesByProjectId: () => dispatch(actionCreators.fetchNetworkRulesByProjectId(projectId)),
    deleteNetworkRule: ruleId => dispatch(actionCreators.deleteNetworkRule(ruleId)),
    resetNetworkRulesError: data => dispatch(actionCreators.resetNetworkRulesError({ data })),
    resetNetwrokRulesSuccess: data => dispatch(actionCreators.resetNetwrokRulesSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetNetwrokRulesSuccess(), network.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
