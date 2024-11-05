import { useSelector, useDispatch } from 'react-redux'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { initialState, InitialStateLog } from './reducer'

export { epics, reducer, initialState }

export const useLog = () => {
  const state = useSelector<InitialStateRoot, InitialStateLog>(
    (state) => state.log
  )

  const dispatch = useDispatch()

  const actions = {
    fetchActionLog: (actionId: number) =>
      dispatch(actionCreators.fetchActionLog({ actionId })),
    resetOpenedActionLog: () => dispatch(actionCreators.resetOpenedActionLog()),
    fetchActionStepLog: (
      actionId: number | undefined,
      serverId: number,
      actionStepOrder: number
    ) => {
      return dispatch(
        actionCreators.fetchActionStepLog({
          actionId,
          serverId,
          actionStepOrder,
        })
      )
    },
    resetOpenedActionStepLog: () =>
      dispatch(actionCreators.resetOpenedActionStepLog()),
  }

  return {
    ...state,
    ...actions,
  }
}
