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
  addServiceToProjectDone,
  addServiceToProjectError,

  // Types
  ADD_SERVICES_TO_PROJECT,
} from './constants'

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
  addServiceToProject,
)
