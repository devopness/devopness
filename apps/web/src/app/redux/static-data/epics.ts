/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { staticData } from '../../../services/devopness'
import {
  Actions,
  FETCH_APPLICATION_OPTIONS,
  FETCH_CRONJOB_OPTIONS,
  FETCH_ENVIRONMENT_OPTIONS,
  FETCH_SERVICE_OPTIONS,
  FETCH_CLOUD_PROVIDERS,
  fetchApplicationOptionsSuccess,
  fetchApplicationOptionsError,
  fetchCronJobOptionsSuccess,
  fetchCronJobOptionsError,
  fetchEnvironmentOptionsSuccess,
  fetchEnvironmentOptionsError,
  fetchServiceOptionsSuccess,
  fetchServiceOptionsError,
  fetchCloudProvidersError,
  fetchCloudProvidersSuccess,
  FETCH_CLOUD_PROVIDERS_SERVICE,
  FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS,
  fetchCloudProviderServiceSuccess,
  fetchCloudProviderServiceError,
  fetchCloudProviderServiceRegionsSuccess,
  fetchCloudProviderServiceRegionsError,
  FETCH_PERMISSIONS,
  fetchPermissionsSuccess,
  fetchPermissionsError,
} from './constants'
import { ActionProps } from './reducer'

export const fetchApplicationOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_APPLICATION_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listApplicationOptions(
        fetchApplicationOptionsSuccess,
        fetchApplicationOptionsError
      )
    )
  )

export const fetchCronJobOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_CRONJOB_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listCronJobOptions(
        fetchCronJobOptionsSuccess,
        fetchCronJobOptionsError
      )
    )
  )

export const fetchEnvironmentOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENT_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listEnvironmentOptions(
        fetchEnvironmentOptionsSuccess,
        fetchEnvironmentOptionsError
      )
    )
  )

export const fetchServiceOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_SERVICE_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listServiceOptions(
        fetchServiceOptionsSuccess,
        fetchServiceOptionsError
      )
    )
  )

export const fetchCloudProviders = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_CLOUD_PROVIDERS),
    mergeMap<ActionProps, any>(() =>
      staticData.listCloudProviders(
        fetchCloudProvidersSuccess,
        fetchCloudProvidersError
      )
    )
  )

export const fetchCloudProviderService = (
  action$: ActionsObservable<Actions>
) =>
  action$.pipe(
    ofType(FETCH_CLOUD_PROVIDERS_SERVICE),
    mergeMap<ActionProps, any>((action) =>
      staticData.getCloudProviderService(
        action.payload.serviceCode,
        fetchCloudProviderServiceSuccess,
        fetchCloudProviderServiceError
      )
    )
  )

export const fetchCloudProviderServiceRegions = (
  action$: ActionsObservable<Actions>
) =>
  action$.pipe(
    ofType(FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS),
    mergeMap<ActionProps, any>((action) =>
      staticData.listCloudProviderServiceRegions(
        action.payload.serviceCode,
        action.payload.regionCode,
        fetchCloudProviderServiceRegionsSuccess,
        fetchCloudProviderServiceRegionsError
      )
    )
  )

export const fetchPermissions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_PERMISSIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listPermissions(fetchPermissionsSuccess, fetchPermissionsError)
    )
  )

export default combineEpics(
  fetchApplicationOptions,
  fetchCronJobOptions,
  fetchEnvironmentOptions,
  fetchServiceOptions,
  fetchCloudProviders,
  fetchCloudProviderService,
  fetchCloudProviderServiceRegions,
  fetchPermissions
)
