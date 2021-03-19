import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from 'src/helpers/redux'

import { applications } from 'src/services/devopness'

import {
  // Actions
  fetchApplicationPipelinesDone,
  fetchApplicationPipelinesError,
  addPipelineToApplicationDone,
  addPipelineToApplicationError,
  deletePipelineDone,
  deletePipelineError,

  // Types
  FETCH_APPLICATION_PIPELINES,
  ADD_PIPELINE_APPLICATION,
  DELETE_PIPELINE,
} from './constants'

export const fetchApplicationPipelines = (action$: ActionsObservable<CreateActionProps>) => action$.pipe(
  ofType(FETCH_APPLICATION_PIPELINES),
  mergeMap<CreateActionProps, any>(action => {
    if (action.payload.params.applicationId) {
      return applications.listApplicationScripts(
        action.payload.params.applicationId,
        fetchApplicationPipelinesDone,
        fetchApplicationPipelinesError,
      )
    }
  }),
)

export const addVariableToApplication = (action$: ActionsObservable<CreateActionProps>) => action$.pipe(
  ofType(ADD_PIPELINE_APPLICATION),
  mergeMap<CreateActionProps, any>(action => {
    if (action.payload.params.applicationId && action.payload.params.applicationScriptCreate) {
      return applications.addScriptToApplication(
        action.payload.params.applicationId,
        action.payload.params.applicationScriptCreate,
        addPipelineToApplicationDone,
        addPipelineToApplicationError,
      )
    }
  }),
)

export const deletePipeline = (action$: ActionsObservable<CreateActionProps>) => action$.pipe(
  ofType(DELETE_PIPELINE),
  mergeMap<CreateActionProps, any>(action => {
    if (action.payload.params.scriptId) {
      return applications.deleteScript(
        action.payload.params.scriptId,
        () => deletePipelineDone({ data: { pipelineRemoved: action.payload.params.scriptId } }),
        deletePipelineError,
      )
    }
  }),
)

export default combineEpics(
  fetchApplicationPipelines,
  addVariableToApplication,
  deletePipeline
)
