import { createAction } from 'src/helpers/redux'

const duckNamePrefix = 'APPLICATION_PIPELINE'

export const FETCH_PIPELINES = `${duckNamePrefix}/FETCH_PIPELINES`
export const FETCH_PIPELINES_DONE = `${duckNamePrefix}/FETCH_PIPELINES_DONE`
export const FETCH_PIPELINES_ERROR = `${duckNamePrefix}/FETCH_PIPELINES_ERROR`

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

export const DELETE_PIPELINE = `${duckNamePrefix}/DELETE_PIPELINE`
export const DELETE_PIPELINE_DONE = `${duckNamePrefix}/DELETE_PIPELINE_DONE`
export const DELETE_PIPELINE_ERROR = `${duckNamePrefix}/DELETE_PIPELINE_ERROR`

export const fetchPipelines = createAction(FETCH_PIPELINES)
export const fetchPipelinesDone = createAction(FETCH_PIPELINES_DONE)
export const fetchPipelinesError = createAction(FETCH_PIPELINES_ERROR)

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

export const deletePipeline = createAction(DELETE_PIPELINE)
export const deletePipelineDone = createAction(DELETE_PIPELINE_DONE)
export const deletePipelineError = createAction(DELETE_PIPELINE_ERROR)
