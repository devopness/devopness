/**
 * This duck epic will implement actions polling to get events updates of any
 * entity running on the server.
 */
import type { ActionsObservable } from 'redux-observable'
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { staticData } from '../../../services/devopness'
import type { Actions } from './constants'
import {
  FETCH_ENVIRONMENT_OPTIONS,
  FETCH_SERVICE_OPTIONS,
  fetchEnvironmentOptionsSuccess,
  fetchEnvironmentOptionsError,
  fetchServiceOptionsSuccess,
  fetchServiceOptionsError,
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
import type { ActionProps } from './reducer'

const fetchEnvironmentOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENT_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listEnvironmentOptions(
        fetchEnvironmentOptionsSuccess,
        fetchEnvironmentOptionsError
      )
    )
  )

const fetchServiceOptions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_SERVICE_OPTIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listServiceOptions(
        fetchServiceOptionsSuccess,
        fetchServiceOptionsError
      )
    )
  )

const fetchCloudProviderService = (action$: ActionsObservable<Actions>) =>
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

const fetchCloudProviderServiceRegions = (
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

const fetchPermissions = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_PERMISSIONS),
    mergeMap<ActionProps, any>(() =>
      staticData.listPermissions(fetchPermissionsSuccess, fetchPermissionsError)
    )
  )

export {
  fetchEnvironmentOptions,
  fetchServiceOptions,
  fetchCloudProviderService,
  fetchCloudProviderServiceRegions,
  fetchPermissions,
}
export default combineEpics(
  fetchEnvironmentOptions,
  fetchServiceOptions,
  fetchCloudProviderService,
  fetchCloudProviderServiceRegions,
  fetchPermissions
)
