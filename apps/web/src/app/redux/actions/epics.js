/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  fetchActionsDone,
  fetchActionsError,

  // Types
  FETCH_ACTIONS,
} from './constants'

export const fetchActions = action$ => action$.pipe(
  ofType(FETCH_ACTIONS),
  tap(console.log),
  mergeMap(action =>
    api.fetchActions(
      action.payload.actionId,
      fetchActionsDone,
      fetchActionsError,
    )),
)

export default combineEpics(
  fetchActions,
)
