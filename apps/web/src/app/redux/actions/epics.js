/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import { from, timer } from 'rxjs'
import { ofType, combineEpics } from 'redux-observable'
import {
  mergeMap,
  map,
  switchMap,
  takeUntil
} from 'rxjs/operators'

import { actions } from '../../../services/devopness'

import {
  POLLING_INTERVAL,
  STOP_POLLING,
  START_POLLING,
  STOP_POLLING_OPENED_ACTION,
  START_POLLING_OPENED_ACTION,

  setActionList,
  setErrorList,
  setOpenedAction,
  setErrorOpenedAction
} from './constants'

export const poolingGetActions = action$ => {
  const stopPolling$ = action$
    .pipe(
      ofType(STOP_POLLING)
    )

  return action$.pipe(
    ofType(START_POLLING),
    mergeMap(() =>
      timer(0, POLLING_INTERVAL)
        .pipe(
          takeUntil(stopPolling$),
          switchMap(() => from(
            actions.getActions(setActionList, setErrorList)
          )),
        )
    )
  )
}

export const poolingGetAction = action$ => {
  const stopPollingOpenedAction$ = action$
    .pipe(
      ofType(STOP_POLLING_OPENED_ACTION)
    )

  return action$.pipe(
    ofType(START_POLLING_OPENED_ACTION),
    map(action => action.payload),
    mergeMap(actionId =>
      timer(0, POLLING_INTERVAL)
        .pipe(
          takeUntil(stopPollingOpenedAction$),
          switchMap(() => from(
            actions.getAction(
              actionId,
              setOpenedAction,
              setErrorOpenedAction
            )
          )),
        )
    )
  )
}

export default combineEpics(
  poolingGetActions,
  poolingGetAction
)
