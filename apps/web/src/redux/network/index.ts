import { useSelector, useDispatch } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../hooks/notification'
import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { initialState, InitialStateNetwork } from './reducer'

export { epics, reducer, initialState }

export const useNetwork = () => {
  const state = useSelector<InitialStateRoot, InitialStateNetwork>(
    (state) => state.network
  )

  const dispatch = useDispatch()

  const actions = {
    addNetworkRule: (
      projectId: number,
      data: SdkModels.NetworkRuleProjectCreate
    ) => {
      return dispatch(
        actionCreators.addNetworkRule({ params: { data, projectId } })
      )
    },
    fetchNetworkRulesByProjectId: (projectId: number) => {
      return dispatch(
        actionCreators.fetchNetworkRulesByProjectId({ params: { projectId } })
      )
    },
    fetchNetworkRuleById: (ruleId: number) => {
      return dispatch(
        actionCreators.fetchNetworkRuleById({ params: { ruleId } })
      )
    },
    deleteNetworkRule: (ruleId: number) => {
      return dispatch(actionCreators.deleteNetworkRule({ params: { ruleId } }))
    },
    updateNetworkRule: (ruleId: number, data: SdkModels.NetworkRuleUpdate) => {
      if (ruleId && data) {
        return dispatch(
          actionCreators.updateNetworkRule({
            params: { ruleId, data },
          })
        )
      }
    },
    resetNetworkRulesError: () =>
      dispatch(actionCreators.resetNetworkRulesError()),
    resetNetworkRulesSuccess: () =>
      dispatch(actionCreators.resetNetworkRulesSuccess()),
    resetNetworkData: () => dispatch(actionCreators.resetNetworkData()),
    resetOpenedNetworkData: () =>
      dispatch(actionCreators.resetOpenedNetworkData()),
  }

  useNotificationWithEffect(
    () => actions.resetNetworkRulesSuccess(),
    state.network.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
