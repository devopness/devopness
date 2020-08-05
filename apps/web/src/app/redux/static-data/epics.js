/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { staticData } from 'app/services/devopness'

import {
  FETCH_STATIC_DATA,

  fetchStaticDataSuccess,
  fetchStaticDataError,
} from './constants'

export const listLanguageRuntimes = action$ => action$.pipe(
  ofType(FETCH_STATIC_DATA),
  mergeMap(action => staticData.listLanguageRuntimes(
    fetchStaticDataSuccess,
    fetchStaticDataError,
  ))
)

export default combineEpics(
  listLanguageRuntimes,
)
