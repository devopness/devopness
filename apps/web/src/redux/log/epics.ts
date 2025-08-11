import {
  ofType,
  combineEpics,
  ActionsObservable,
  type Epic,
} from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import type { Observable } from 'rxjs'
import type { InitialStateRoot } from '../type'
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

export const fetchActionLog: Epic<
  CreateActionProps,
  CreateActionProps,
  InitialStateRoot
> = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ACTION_LOG),
    mergeMap(
      (action: CreateActionProps) =>
        logs.getActionLog(
          (action as any).payload?.actionId,
          fetchActionLogDone,
          fetchActionLogError
        ) as unknown as Observable<CreateActionProps>
    )
  )

export const fetchActionStepLog: Epic<
  CreateActionProps,
  CreateActionProps,
  InitialStateRoot
> = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ACTION_STEP_LOG),
    mergeMap(
      (action: CreateActionProps) =>
        logs.getActionStepLog(
          (action as any).payload?.actionId,
          (action as any).payload?.serverId,
          (action as any).payload?.actionStepOrder,
          fetchActionStepLogDone,
          fetchActionStepLogError
        ) as unknown as Observable<CreateActionProps>
    )
  )

export default combineEpics(fetchActionLog, fetchActionStepLog)
