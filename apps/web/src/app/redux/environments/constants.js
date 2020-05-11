import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ENVIRONMENTS'

// Redux Types
export const SET_ENVIRONMENTS = `${duckNamePrefix}/SET_ENVIRONMENTS`

export const ADD_ENVIRONMENTS = `${duckNamePrefix}/ADD_ENVIRONMENTS`
export const ADD_ENVIRONMENTS_DONE = `${duckNamePrefix}/ADD_ENVIRONMENTS_DONE`
export const ADD_ENVIRONMENTS_ERROR = `${duckNamePrefix}/ADD_ENVIRONMENTS_ERROR`

export const DELETE_ENVIRONMENT_BY_ID = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID`
export const DELETE_ENVIRONMENT_BY_ID_DONE = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID_DONE`
export const DELETE_ENVIRONMENT_BY_ID_ERROR = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID_ERROR`

export const RESET_ENVIRONMENTS_ERROR = `${duckNamePrefix}/RESET_ENVIRONMENTS_ERROR`
export const RESET_ENVIRONMENTS_SUCCESS = `${duckNamePrefix}/RESET_ENVIRONMENTS_SUCCESS`

export const FETCH_ENVIRONMENTS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID`
export const FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE`
export const FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR`

// Redux Actions (format: { type, payload })
export const setEnvironments = createAction(SET_ENVIRONMENTS)

export const addEnvironment = createAction(ADD_ENVIRONMENTS)
export const addEnvironmentDone = createAction(ADD_ENVIRONMENTS_DONE)
export const addEnvironmentError = createAction(ADD_ENVIRONMENTS_ERROR)

export const deleteEnvironmentById = createAction(DELETE_ENVIRONMENT_BY_ID)
export const deleteEnvironmentByIdDone = createAction(DELETE_ENVIRONMENT_BY_ID_DONE)
export const deleteEnvironmentByIdError = createAction(DELETE_ENVIRONMENT_BY_ID_ERROR)

export const resetEnvironmentError = createAction(RESET_ENVIRONMENTS_ERROR)
export const resetEnvironmentSuccess = createAction(RESET_ENVIRONMENTS_SUCCESS)

export const fetchEnvironmentsByProjectId = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID)
export const fetchEnvironmentsByProjectIdDone = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE)
export const fetchEnvironmentsByProjectIdError = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR)
