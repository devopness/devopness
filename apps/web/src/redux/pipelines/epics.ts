import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from 'src/helpers/redux'

import { applications, pipelines } from 'src/services/devopness'

import {
  // Actions
  addPipelineToApplicationDone,
  addPipelineToApplicationError,
  deletePipelineDone,
  deletePipelineError,
  fetchApplicationPipelinesDone,
  fetchApplicationPipelinesError,
  fetchPipelinesDone,
  fetchPipelinesError,

  // Types
  ADD_PIPELINE_APPLICATION,
  DELETE_PIPELINE,
  FETCH_APPLICATION_PIPELINES,
  FETCH_PIPELINES,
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

export const fetchPipelines = (action$: ActionsObservable<CreateActionProps>) => action$.pipe(
  ofType(FETCH_PIPELINES),
  mergeMap<CreateActionProps, any>(action => {
    if (action.payload.params.resourceType && action.payload.params.resourceId) {
      return pipelines.getPipelines(
        action.payload.params.resourceType,
        action.payload.params.resourceId,
        fetchPipelinesDone,
        fetchPipelinesError,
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
