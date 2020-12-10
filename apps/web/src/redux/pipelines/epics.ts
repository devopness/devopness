import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../app/helpers/redux'

import { Actions } from './constants'

import { applications } from '../../services/devopness'

import {
  // Actions
  fetchApplicationPipelinesDone,
  fetchApplicationPipelinesError,
  addPipelineToApplicationDone,
  addPipelineToApplicationError,
  deleteScriptDone,
  deleteScriptError,

  // Types
  FETCH_APPLICATION_PIPELINES,
  ADD_PIPELINE_APPLICATION,
  DELETE_SCRIPT,
} from './constants'

export const fetchApplicationPipelines = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_APPLICATION_PIPELINES),
  mergeMap<CreateActionProps, any>(action => applications.listApplicationScripts(
    action.payload,
    fetchApplicationPipelinesDone,
    fetchApplicationPipelinesError,
  )),
)

export const addVariableToApplication = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_PIPELINE_APPLICATION),
  mergeMap<CreateActionProps, any>(action => applications.addScriptToApplication(
    action.payload?.applicationId,
    action.payload?.applicationScriptCreate,
    addPipelineToApplicationDone,
    addPipelineToApplicationError,
  )),
)

export const deleteScript = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_SCRIPT),
  mergeMap<CreateActionProps, any>(action => applications.deleteScript(
    action.payload.scriptId,
    () => deleteScriptDone({ scriptId: action.payload.scriptId }),
    deleteScriptError,
  )),
)

export default combineEpics(
  fetchApplicationPipelines,
  addVariableToApplication,
  deleteScript
)
