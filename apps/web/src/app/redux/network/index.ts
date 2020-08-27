import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../../app/hooks/notification'

import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useNetwork = () => {
  // select duck from store
  const state = useSelector<any, InitialState>(state => state.network)

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const projectId = getParameter('/projects/[0-9]+')

  const { network } = state

  const dispatch = useDispatch()

  // set actions with dispatch
  const actions = {
    setNetworkRules: (data: SdkModels.NetworkRule) => dispatch(actionCreators.setNetworkRules(data)),
    addNetworkRule: (data: SdkModels.NetworkRuleCreate) => dispatch(actionCreators.addNetworkRule({ data, projectId })),
    fetchNetworkRulesByProjectId: () => dispatch(actionCreators.fetchNetworkRulesByProjectId({ projectId })),
    fetchNetworkRulesById: (ruleId: number) => dispatch(actionCreators.fetchNetworkRulesById({ ruleId })),
    deleteNetworkRule: (ruleId: number) => dispatch(actionCreators.deleteNetworkRule({ ruleId })),
    resetNetworkRulesError: () => dispatch(actionCreators.resetNetworkRulesError()),
    resetNetworkRulesSuccess: () => dispatch(actionCreators.resetNetworkRulesSuccess()),
    resetNetworkData: () => dispatch(actionCreators.resetNetworkData()),
  }

  useNotificationWithEffect(() => actions.resetNetworkRulesSuccess(), network.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
