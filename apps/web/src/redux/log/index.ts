import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'
import reducer, { initialState, InitialStateLog } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export {
  epics,
  reducer,
  initialState
}

export const useLog = () => {
  const state = useSelector<InitialStateRoot, InitialStateLog>(state => state.log)

  const dispatch = useDispatch()

  const actions = {
    fetchActionLog: (actionId: number) => dispatch(actionCreators.fetchActionLog({ actionId })),
    resetOpenedActionLog: () => dispatch(actionCreators.resetOpenedActionLog()),
    fetchActionStepLog: (actionId: number, serverId: number, actionStepOrder: number) => {
      return dispatch(actionCreators.fetchActionStepLog({
        actionId,
        serverId,
        actionStepOrder
      }))
    },
    resetOpenedActionStepLog: () => dispatch(actionCreators.resetOpenedActionStepLog()),
  }

  return {
    ...state,
    ...actions,
  }
}
