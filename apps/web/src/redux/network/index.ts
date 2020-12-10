import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../app/hooks/notification'

import * as actionCreators from './constants'

import reducer, { initialState, InitialStateNetwork } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export {
  epics,
  reducer,
  initialState,
}

export const useNetwork = () => {
  const state = useSelector<InitialStateRoot, InitialStateNetwork>(state => state.network)

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()

  const actions = {
    addNetworkRule: (data: SdkModels.NetworkRuleCreate) => dispatch(actionCreators.addNetworkRule({ data, projectId })),
    fetchNetworkRulesByProjectId: () => dispatch(actionCreators.fetchNetworkRulesByProjectId({ projectId })),
    fetchNetworkRulesById: (ruleId: number) => dispatch(actionCreators.fetchNetworkRulesById({ ruleId })),
    deleteNetworkRule: (ruleId: number) => dispatch(actionCreators.deleteNetworkRule({ ruleId })),
    resetNetworkRulesError: () => dispatch(actionCreators.resetNetworkRulesError()),
    resetNetworkRulesSuccess: () => dispatch(actionCreators.resetNetworkRulesSuccess()),
    resetNetworkData: () => dispatch(actionCreators.resetNetworkData()),
    resetOpenedNetworkData: () => dispatch(actionCreators.resetOpenedNetworkData()),
  }

  useNotificationWithEffect(() => actions.resetNetworkRulesSuccess(), state.network.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
