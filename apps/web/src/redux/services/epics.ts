/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../app/helpers/redux'

import { Actions } from './constants'

import { services } from '../../services/devopness'

import {
  // Actions
  fetchServicesByProjectIdDone,
  fetchServicesByProjectIdError,
  reloadServiceByIdError,
  reloadServiceByIdDone,
  restartServiceByIdError,
  restartServiceByIdDone,
  updateStatusServiceByIdDone,
  updateStatusServiceByIdError,
  addServiceToProjectDone,
  addServiceToProjectError,

  // Types
  FETCH_SERVICES_BY_PROJECT_ID,
  RELOAD_SERVICE_BY_ID,
  RESTART_SERVICE_BY_ID,
  UPDATE_STATUS_SERVICE_BY_ID,
  ADD_SERVICES_TO_PROJECT,
} from './constants'

export const fetchServicesByProjectId = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVICES_BY_PROJECT_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.fetchProjectServices(
      action.payload.projectId,
      fetchServicesByProjectIdDone,
      fetchServicesByProjectIdError,
    )),
)

export const reloadServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(RELOAD_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.reloadServiceById(
      action.payload.serviceId,
      reloadServiceByIdDone,
      reloadServiceByIdError,
    )),
)

export const restartServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(RESTART_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.restartServiceById(
      action.payload.serviceId,
      restartServiceByIdDone,
      restartServiceByIdError,
    )),
)

export const updateStatusServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(UPDATE_STATUS_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.updateStatusServiceById(
      action.payload.serviceId,
      updateStatusServiceByIdDone,
      updateStatusServiceByIdError,
    )),
)

export const addServiceToProject = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_SERVICES_TO_PROJECT),
  mergeMap<CreateActionProps, any>(action =>
    services.addServiceToProject(
      action.payload.projectId,
      action.payload.serviceCreate,
      addServiceToProjectDone,
      addServiceToProjectError,
    )),
)

export default combineEpics(
  fetchServicesByProjectId,
  reloadServiceById,
  restartServiceById,
  updateStatusServiceById,
  addServiceToProject,
)
