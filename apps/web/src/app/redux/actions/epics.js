/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import {
  from,
  timer,
} from 'rxjs'
import {
  ofType,
  combineEpics
} from 'redux-observable'
import {
  tap,
  mergeMap,
  map,
  switchMap,
  takeUntil
} from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  POLLING_INTERVAL,
  STOP_POLLING,
  START_POLLING,
  setActionList,
  setErrorList
} from './constants'

export const poolingApiActions = action$ => {
  const stopPolling$ = action$.pipe(
    ofType(STOP_POLLING)
  )

  return action$.pipe(
    ofType(START_POLLING),
    map(action => action.payload),
    mergeMap(id =>
      timer(0, POLLING_INTERVAL).pipe(
        takeUntil(stopPolling$),
        tap(console.log),
        switchMap(() => from(
          api.getActions(setActionList, setErrorList)
        )),
      )
    )
  )
}

export default combineEpics(
  poolingApiActions,
)
