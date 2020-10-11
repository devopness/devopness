/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { ActionProps } from './reducer'
import { Actions } from './constants'

import { staticData } from '../../../services/devopness'

import {
  FETCH_APPLICATION_OPTIONS,
  FETCH_CRONJOB_OPTIONS,
  FETCH_ENVIRONMENT_OPTIONS,
  FETCH_SERVICE_OPTIONS,
  FETCH_SERVER_OPTIONS,

  fetchApplicationOptionsSuccess,
  fetchApplicationOptionsError,
  fetchCronJobOptionsSuccess,
  fetchCronJobOptionsError,
  fetchEnvironmentOptionsSuccess,
  fetchEnvironmentOptionsError,
  fetchServiceOptionsSuccess,
  fetchServiceOptionsError,
  fetchServerOptionsSuccess,
  fetchServerOptionsError,
} from './constants'

export const fetchApplicationOptions = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_APPLICATION_OPTIONS),
  mergeMap<ActionProps, any>(() => staticData.listApplicationOptions(
    fetchApplicationOptionsSuccess,
    fetchApplicationOptionsError,
  ))
)

export const fetchCronJobOptions = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_CRONJOB_OPTIONS),
  mergeMap<ActionProps, any>(() => staticData.listCronJobOptions(
    fetchCronJobOptionsSuccess,
    fetchCronJobOptionsError,
  ))
)

export const fetchEnvironmentOptions = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_ENVIRONMENT_OPTIONS),
  mergeMap<ActionProps, any>(() => staticData.listEnvironmentOptions(
    fetchEnvironmentOptionsSuccess,
    fetchEnvironmentOptionsError,
  ))
)

export const fetchServiceOptions = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVICE_OPTIONS),
  mergeMap<ActionProps, any>(() => staticData.listServiceOptions(
    fetchServiceOptionsSuccess,
    fetchServiceOptionsError,
  ))
)

export const fetchServerOptions = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVER_OPTIONS),
  mergeMap<ActionProps, any>(() => staticData.listServerOptions(
    fetchServerOptionsSuccess,
    fetchServerOptionsError,
  ))
)

export default combineEpics(
  fetchApplicationOptions,
  fetchCronJobOptions,
  fetchEnvironmentOptions,
  fetchServiceOptions,
  fetchServerOptions
)
