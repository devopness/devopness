/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import type { ActionsObservable } from 'redux-observable';
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import type { CreateActionProps } from '../../helpers/redux'
import { services } from '../../services/devopness'
import {
  fetchServiceByIdDone,
  fetchServiceByIdError,
  deleteServiceByIdDone,
  deleteServiceByIdError,
  addServiceDone,
  addServiceError,
  updateServiceDone,
  updateServiceError,

  // Types
  FETCH_SERVICE_BY_ID,
  UPDATE_STATUS_SERVICE_BY_ID,
  DELETE_SERVICE_BY_ID,
  ADD_SERVICE,
  RELOAD_SERVICE_BY_ID,
  RESTART_SERVICE_BY_ID,
  UPDATE_SERVICE,
} from './constants'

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

export const addService = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_SERVICE),
    mergeMap<CreateActionProps, any>((action) =>
      services.addService(
        action.payload.params.environmentId,
        action.payload.params.serviceCreate,
        addServiceDone,
        addServiceError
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
  fetchServiceById,
  deleteServiceById,
  addService,
  updateServiceById
)
