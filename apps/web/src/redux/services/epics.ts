/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'

import { services } from '../../services/devopness'

import {
  fetchServicesByProjectIdDone,
  fetchServicesByProjectIdError,
  fetchListEnvironmentServicesDone,
  fetchListEnvironmentServicesError,
  fetchServiceByIdDone,
  fetchServiceByIdError,
  deleteServiceByIdDone,
  deleteServiceByIdError,
  reloadServiceByIdError,
  reloadServiceByIdDone,
  restartServiceByIdError,
  restartServiceByIdDone,
  updateStatusServiceByIdDone,
  updateStatusServiceByIdError,
  addServiceToProjectDone,
  addServiceToProjectError,
  updateServiceDone,
  updateServiceError,

  // Types
  FETCH_SERVICES_BY_PROJECT_ID,
  FETCH_LIST_ENVIRONMENT_SERVICES,
  FETCH_SERVICE_BY_ID,
  UPDATE_STATUS_SERVICE_BY_ID,
  DELETE_SERVICE_BY_ID,
  ADD_SERVICES_TO_PROJECT,
  RELOAD_SERVICE_BY_ID,
  RESTART_SERVICE_BY_ID,
  UPDATE_SERVICE,
} from './constants'

export const fetchServicesByProjectId = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SERVICES_BY_PROJECT_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.fetchProjectServices(
        action.payload.params.projectId,
        fetchServicesByProjectIdDone,
        fetchServicesByProjectIdError
      )
    )
  )

export const fetchListEnvironmentServices = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_LIST_ENVIRONMENT_SERVICES),
    mergeMap<CreateActionProps, any>((action) =>
      services.fetchListEnvironmentServices(
        action.payload.params.environmentId,
        fetchListEnvironmentServicesDone,
        fetchListEnvironmentServicesError
      )
    )
  )

export const fetchServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SERVICE_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.fetchServiceById(
        action.payload.params.serviceId,
        fetchServiceByIdDone,
        fetchServiceByIdError
      )
    )
  )

export const deleteServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(DELETE_SERVICE_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.deleteServiceById(
        action.payload.params.serviceId,
        deleteServiceByIdDone,
        deleteServiceByIdError
      )
    )
  )

export const addServiceToProject = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(ADD_SERVICES_TO_PROJECT),
    mergeMap<CreateActionProps, any>((action) =>
      services.addServiceToProject(
        action.payload.params.projectId,
        action.payload.params.serviceCreate,
        addServiceToProjectDone,
        addServiceToProjectError
      )
    )
  )

export const reloadServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(RELOAD_SERVICE_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.reloadServiceById(
        action.payload.params.serviceId,
        action.payload.params.serviceReload,
        reloadServiceByIdDone,
        reloadServiceByIdError
      )
    )
  )

export const restartServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(RESTART_SERVICE_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.restartServiceById(
        action.payload.params.serviceId,
        action.payload.params.serviceRestart,
        restartServiceByIdDone,
        restartServiceByIdError
      )
    )
  )

export const updateStatusServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(UPDATE_STATUS_SERVICE_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      services.updateStatusServiceById(
        action.payload.params.serviceId,
        action.payload.params.serviceStatusUpdate,
        updateStatusServiceByIdDone,
        updateStatusServiceByIdError
      )
    )
  )

export const updateServiceById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(UPDATE_SERVICE),
    mergeMap<CreateActionProps, any>((action) =>
      services.updateServiceById(
        action.payload.params.serviceId,
        action.payload.params.serviceUpdate,
        updateServiceDone,
        updateServiceError
      )
    )
  )

export default combineEpics(
  fetchServicesByProjectId,
  fetchListEnvironmentServices,
  fetchServiceById,
  deleteServiceById,
  addServiceToProject,
  reloadServiceById,
  restartServiceById,
  updateStatusServiceById,
  updateServiceById
)
