import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../hooks/notification'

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
    addNetworkRule: (data: SdkModels.NetworkRuleCreate) => {
      if (data && projectId) {
        return dispatch(actionCreators.addNetworkRule({ params: { data, projectId } }))
      }
    },
    fetchNetworkRulesByProjectId: () => {
      if (projectId) {
        return dispatch(actionCreators.fetchNetworkRulesByProjectId({ params: { projectId } }))
      }
    },
    fetchListEnvironmentNetworkRules: (environmentId: number) => {
      if (environmentId) {
        return dispatch(actionCreators.fetchListEnvironmentNetworkRules({ params: { environmentId } }))
      }
    },
    fetchNetworkRuleById: (ruleId: number) => {
      if (ruleId) {
        return dispatch(actionCreators.fetchNetworkRuleById({ params: { ruleId } }))
      }
    },
    deleteNetworkRule: (ruleId: number) => {
      if (ruleId) {
        return dispatch(actionCreators.deleteNetworkRule({ params: { ruleId } }))
      }
    },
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
