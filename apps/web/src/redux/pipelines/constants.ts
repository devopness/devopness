import { createAction, CreateActionProps } from '../../app/helpers/redux'

const duckNamePrefix = 'APPLICATION_PIPELINE'

export const FETCH_APPLICATION_PIPELINES = `${duckNamePrefix}/FETCH_APPLICATION_PIPELINES`
export const FETCH_APPLICATION_PIPELINES_DONE = `${duckNamePrefix}/FETCH_APPLICATION_PIPELINES_DONE`
export const FETCH_APPLICATION_PIPELINES_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_PIPELINES_ERROR`

export const ADD_PIPELINE_APPLICATION = `${duckNamePrefix}/ADD_PIPELINE_APPLICATION`
export const ADD_PIPELINE_APPLICATION_DONE = `${duckNamePrefix}/ADD_PIPELINE_APPLICATION_DONE`
export const ADD_PIPELINE_APPLICATION_ERROR = `${duckNamePrefix}/ADD_PIPELINE_APPLICATION_ERROR`

export const RESET_APPLICATION_PIPELINES_ERROR = `${duckNamePrefix}/RESET_APPLICATION_PIPELINES_ERROR`
export const RESET_APPLICATION_PIPELINES_SUCCESS = `${duckNamePrefix}/RESET_APPLICATION_PIPELINES_SUCCESS`
export const RESET_APPLICATION_PIPELINES_DATA = `${duckNamePrefix}/RESET_APPLICATION_PIPELINES_DATA`

export const RESET_OPENED_APPLICATION_PIPELINES_ERROR = `${duckNamePrefix}/RESET_OPENED_APPLICATION_PIPELINES_ERROR`
export const RESET_OPENED_APPLICATION_PIPELINES_SUCCESS = `${duckNamePrefix}/RESET_OPENED_APPLICATION_PIPELINES_SUCCESS`
export const RESET_OPENED_APPLICATION_PIPELINES_DATA = `${duckNamePrefix}/RESET_OPENED_APPLICATION_PIPELINES_DATA`

export const DELETE_SCRIPT = `${duckNamePrefix}/DELETE_SCRIPT`
export const DELETE_SCRIPT_DONE = `${duckNamePrefix}/DELETE_SCRIPT_DONE`
export const DELETE_SCRIPT_ERROR = `${duckNamePrefix}/DELETE_SCRIPT_ERROR`

export const fetchApplicationPipelines = createAction(FETCH_APPLICATION_PIPELINES)
export const fetchApplicationPipelinesDone = createAction(FETCH_APPLICATION_PIPELINES_DONE)
export const fetchApplicationPipelinesError = createAction(FETCH_APPLICATION_PIPELINES_ERROR)

export const addPipelineToApplication = createAction(ADD_PIPELINE_APPLICATION)
export const addPipelineToApplicationDone = createAction(ADD_PIPELINE_APPLICATION_DONE)
export const addPipelineToApplicationError = createAction(ADD_PIPELINE_APPLICATION_ERROR)

export const resetApplicationPipelinesDone = createAction(RESET_APPLICATION_PIPELINES_ERROR)
export const resetApplicationPipelinesError = createAction(RESET_APPLICATION_PIPELINES_SUCCESS)
export const resetApplicationPipelinesData = createAction(RESET_APPLICATION_PIPELINES_DATA)

export const resetOpenedApplicationPipelinesDone = createAction(RESET_OPENED_APPLICATION_PIPELINES_ERROR)
export const resetOpenedApplicationPipelinesError = createAction(RESET_OPENED_APPLICATION_PIPELINES_SUCCESS)
export const resetOpenedApplicationPipelinesData = createAction(RESET_OPENED_APPLICATION_PIPELINES_DATA)

export const deleteScript = createAction(DELETE_SCRIPT)
export const deleteScriptDone = createAction(DELETE_SCRIPT_DONE)
export const deleteScriptError = createAction(DELETE_SCRIPT_ERROR)

export type Actions = CreateActionProps
