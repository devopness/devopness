/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'

import { services, logs } from '../../services/devopness'

import {
  Actions,
  fetchServiceByIdDone,
  fetchServiceByIdError,
  deleteServiceByIdDone,
  deleteServiceByIdError,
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
  fetchServiceActionStatusStepLogDone,
  fetchServiceActionStatusStepLogError,
  fetchServiceActionRestartStepLogDone,
  fetchServiceActionRestartStepLogError,
  fetchServiceActionReloadStepLogDone,
  fetchServiceActionReloadStepLogError,

  // Types
  FETCH_SERVICES_BY_PROJECT_ID,
  RELOAD_SERVICE_BY_ID,
  RESTART_SERVICE_BY_ID,
  UPDATE_STATUS_SERVICE_BY_ID,
  FETCH_SERVICE_BY_ID,
  DELETE_SERVICE_BY_ID,
  ADD_SERVICES_TO_PROJECT,
  SERVICE_ACTION_STATUS_STEP_LOG,
  SERVICE_ACTION_RELOAD_STEP_LOG,
  SERVICE_ACTION_RESTART_STEP_LOG,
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
      action.payload.serviceReload,
      reloadServiceByIdDone,
      reloadServiceByIdError,
    )),
)

export const restartServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(RESTART_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.restartServiceById(
      action.payload.serviceId,
      action.payload.serviceRestart,
      restartServiceByIdDone,
      restartServiceByIdError,
    )),
)

export const updateStatusServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(UPDATE_STATUS_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.updateStatusServiceById(
      action.payload.serviceId,
      action.payload.serviceStatusUpdate,
      updateStatusServiceByIdDone,
      updateStatusServiceByIdError,
    )),
)

export const fetchServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.fetchServiceById(
      action.payload.serviceId,
      fetchServiceByIdDone,
      fetchServiceByIdError,
    )),
)

export const deleteServiceById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_SERVICE_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    services.deleteServiceById(
      action.payload.serviceId,
      deleteServiceByIdDone,
      deleteServiceByIdError,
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

export const fetchServiceActionStatusStepLog = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(SERVICE_ACTION_STATUS_STEP_LOG),
  mergeMap<CreateActionProps, any>(action =>
    logs.getServiceStatusLog(
      action.payload?.serviceId,
      fetchServiceActionStatusStepLogDone,
      fetchServiceActionStatusStepLogError,
    )
  ),
)

export const fetchServiceActionReloadStepLog = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(SERVICE_ACTION_RELOAD_STEP_LOG),
  mergeMap<CreateActionProps, any>(action =>
    logs.getServiceReloadLog(
      action.payload?.serviceId,
      fetchServiceActionReloadStepLogDone,
      fetchServiceActionReloadStepLogError,
    )
  ),
)

export const fetchServiceActionRestartStepLog = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(SERVICE_ACTION_RESTART_STEP_LOG),
  mergeMap<CreateActionProps, any>(action =>
    logs.getServiceRestartLog(
      action.payload?.serviceId,
      fetchServiceActionRestartStepLogDone,
      fetchServiceActionRestartStepLogError,
    )
  ),
)

export default combineEpics(
  fetchServicesByProjectId,
  reloadServiceById,
  restartServiceById,
  updateStatusServiceById,
  fetchServiceById,
  deleteServiceById,
  addServiceToProject,
  fetchServiceActionStatusStepLog,
  fetchServiceActionReloadStepLog,
  fetchServiceActionRestartStepLog,
)
