/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sourceProviders } from '../../../services/devopness'

import {
  // Actions
  fetchRepositoriesDone,
  fetchRepositoriesError,
  fetchRepositoryDone,
  fetchRepositoryError,

  // Types
  FETCH_REPOSITORIES,
  FETCH_REPOSITORY,
} from './constants'

export const fetchRepositories = action$ => action$.pipe(
  ofType(FETCH_REPOSITORIES),
  mergeMap(action =>
    sourceProviders.fetchRepositories(
      action.payload,
      fetchRepositoriesDone,
      fetchRepositoriesError,
    )),
)

export const fetchRepository = action$ => action$.pipe(
  ofType(FETCH_REPOSITORY),
  mergeMap(action =>
    sourceProviders.fetchRepository(
      action.payload?.providerId,
      action.payload?.repositoryOwner,
      action.payload?.repositoryName,
      fetchRepositoryDone,
      fetchRepositoryError,
    )),
)
export default combineEpics(
  fetchRepositories,
  fetchRepository,
)
