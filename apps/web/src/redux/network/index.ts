import { useSelector, useDispatch } from 'react-redux'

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
    fetchNetworkRuleById: (ruleId: number) => {
      return dispatch(
        actionCreators.fetchNetworkRuleById({ params: { ruleId } })
      )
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
