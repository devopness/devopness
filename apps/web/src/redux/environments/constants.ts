import { createAction, CreateActionProps } from '../../app/helpers/redux'

const duckNamePrefix = 'ENVIRONMENTS'

// Redux Types
export const ADD_ENVIRONMENTS = `${duckNamePrefix}/ADD_ENVIRONMENTS`
export const ADD_ENVIRONMENTS_DONE = `${duckNamePrefix}/ADD_ENVIRONMENTS_DONE`
export const ADD_ENVIRONMENTS_ERROR = `${duckNamePrefix}/ADD_ENVIRONMENTS_ERROR`

export const UPDATE_ENVIRONMENT = `${duckNamePrefix}/UPDATE_ENVIRONMENT`
export const UPDATE_ENVIRONMENT_DONE = `${duckNamePrefix}/UPDATE_ENVIRONMENT_DONE`
export const UPDATE_ENVIRONMENT_ERROR = `${duckNamePrefix}/UPDATE_ENVIRONMENT_ERROR`

export const DELETE_ENVIRONMENT_BY_ID = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID`
export const DELETE_ENVIRONMENT_BY_ID_DONE = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID_DONE`
export const DELETE_ENVIRONMENT_BY_ID_ERROR = `${duckNamePrefix}/DELETE_ENVIRONMENT_BY_ID_ERROR`

export const RESET_ENVIRONMENTS_ERROR = `${duckNamePrefix}/RESET_ENVIRONMENTS_ERROR`
export const RESET_ENVIRONMENTS_SUCCESS = `${duckNamePrefix}/RESET_ENVIRONMENTS_SUCCESS`

export const RESET_ENVIRONMENTS_DATA = `${duckNamePrefix}/RESET_ENVIRONMENTS_DATA`

export const FETCH_ENVIRONMENTS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID`
export const FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE`
export const FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR`

export const FETCH_ENVIRONMENTS_BY_ID = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_ID`
export const FETCH_ENVIRONMENTS_BY_ID_DONE = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_ID_DONE`
export const FETCH_ENVIRONMENTS_BY_ID_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENTS_BY_ID_ERROR`

export const LINK_SERVERS = `${duckNamePrefix}/LINK_SERVERS`
export const LINK_SERVERS_DONE = `${duckNamePrefix}/LINK_SERVERS_DONE`
export const LINK_SERVERS_ERROR = `${duckNamePrefix}/LINK_SERVERS_ERROR`

export const RESET_ENVIRONMENT_ERROR = `${duckNamePrefix}/RESET_ENVIRONMENT_ERROR`
export const RESET_ENVIRONMENT_SUCCESS = `${duckNamePrefix}/RESET_ENVIRONMENT_SUCCESS`

export const RESET_ENVIRONMENT_DATA = `${duckNamePrefix}/RESET_ENVIRONMENT_DATA`

// Redux Actions (format: { type, payload })
export const addEnvironment = createAction(ADD_ENVIRONMENTS)
export const addEnvironmentDone = createAction(ADD_ENVIRONMENTS_DONE)
export const addEnvironmentError = createAction(ADD_ENVIRONMENTS_ERROR)

export const updateEnvironment = createAction(UPDATE_ENVIRONMENT)
export const updateEnvironmentDone = createAction(UPDATE_ENVIRONMENT_DONE)
export const updateEnvironmentError = createAction(UPDATE_ENVIRONMENT_ERROR)

export const deleteEnvironmentById = createAction(DELETE_ENVIRONMENT_BY_ID)
export const deleteEnvironmentByIdDone = createAction(DELETE_ENVIRONMENT_BY_ID_DONE)
export const deleteEnvironmentByIdError = createAction(DELETE_ENVIRONMENT_BY_ID_ERROR)

export const resetEnvironmentsError = createAction(RESET_ENVIRONMENTS_ERROR)
export const resetEnvironmentsSuccess = createAction(RESET_ENVIRONMENTS_SUCCESS)

export const resetEnvironmentsData = createAction(RESET_ENVIRONMENTS_DATA)

export const fetchEnvironmentsByProjectId = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID)
export const fetchEnvironmentsByProjectIdDone = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE)
export const fetchEnvironmentsByProjectIdError = createAction(FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR)

export const fetchEnvironmentsById = createAction(FETCH_ENVIRONMENTS_BY_ID)
export const fetchEnvironmentsByIdDone = createAction(FETCH_ENVIRONMENTS_BY_ID_DONE)
export const fetchEnvironmentsByIdError = createAction(FETCH_ENVIRONMENTS_BY_ID_ERROR)

export const linkServers = createAction(LINK_SERVERS)
export const linkServersDone = createAction(LINK_SERVERS_DONE)
export const linkServersError = createAction(LINK_SERVERS_ERROR)

export const resetEnvironmentError = createAction(RESET_ENVIRONMENT_ERROR)
export const resetEnvironmentSuccess = createAction(RESET_ENVIRONMENT_SUCCESS)

export const resetEnvironmentData = createAction(RESET_ENVIRONMENT_DATA)

export type Actions = CreateActionProps
