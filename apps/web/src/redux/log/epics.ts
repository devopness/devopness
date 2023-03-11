import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { logs } from '../../services/devopness'
import {
  Actions,
  // Actions
  fetchActionLogDone,
  fetchActionLogError,
  fetchActionStepLogDone,
  fetchActionStepLogError,

  // Types
  FETCH_ACTION_LOG,
  FETCH_ACTION_STEP_LOG,
} from './constants'

export const fetchActionLog = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ACTION_LOG),
    mergeMap<CreateActionProps, any>((action) =>
      logs.getActionLog(
        action.payload?.actionId,
        fetchActionLogDone,
        fetchActionLogError
      )
    )
  )

export const fetchActionStepLog = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ACTION_STEP_LOG),
    mergeMap<CreateActionProps, any>((action) =>
      logs.getActionStepLog(
        action.payload?.actionId,
        action.payload?.serverId,
        action.payload?.actionStepOrder,
        fetchActionStepLogDone,
        fetchActionStepLogError
      )
    )
  )

export default combineEpics(fetchActionLog, fetchActionStepLog)
