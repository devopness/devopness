import { useSelector, useDispatch } from 'react-redux'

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
  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const { network } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setNetworkRules: data => dispatch(actionCreators.setNetworkRules(data)),
    addNetworkRule: data => dispatch(actionCreators.addNetworkRule({ data, projectId: projectId })),
    fetchNetworkRulesByProjectId: () => dispatch(actionCreators.fetchNetworkRulesByProjectId(projectId)),
    fetchNetworkRulesById: ruleId => dispatch(actionCreators.fetchNetworkRulesById({ ruleId })),
    deleteNetworkRule: ruleId => dispatch(actionCreators.deleteNetworkRule(ruleId)),
    resetNetworkRulesError: data => dispatch(actionCreators.resetNetworkRulesError({ data })),
    resetNetworkRulesSuccess: data => dispatch(actionCreators.resetNetworkRulesSuccess({ data })),
    resetNetworkData: () => dispatch(actionCreators.resetNetworkData()),
  }

  useNotificationWithEffect(() => actions.resetNetworkRulesSuccess(), network.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
