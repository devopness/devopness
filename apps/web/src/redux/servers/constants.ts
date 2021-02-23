import { createAction } from '../../helpers/redux'

const duckNamePrefix = 'SERVERS'

export const SECONDS = 5

// Redux Types
export const ADD_SERVER = `${duckNamePrefix}/ADD_SERVER`
export const ADD_SERVER_DONE = `${duckNamePrefix}/ADD_SERVER_DONE`
export const ADD_SERVER_ERROR = `${duckNamePrefix}/ADD_SERVER_ERROR`

export const FETCH_SERVERS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID`
export const FETCH_SERVERS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID_DONE`
export const FETCH_SERVERS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID_ERROR`

export const FETCH_LIST_ENVIRONMENT_SERVERS = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVERS`
export const FETCH_LIST_ENVIRONMENT_SERVERS_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVERS_DONE`
export const FETCH_LIST_ENVIRONMENT_SERVERS_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVERS_ERROR`

export const FETCH_SERVER_BY_ID = `${duckNamePrefix}/FETCH_SERVER_BY_ID`
export const FETCH_SERVER_BY_ID_DONE = `${duckNamePrefix}/FETCH_SERVER_BY_ID_DONE`
export const FETCH_SERVER_BY_ID_ERROR = `${duckNamePrefix}/FETCH_SERVER_BY_ID_ERROR`

export const FETCH_CONNECTION_COMMAND = `${duckNamePrefix}/FETCH_CONNECTION_COMMAND`
export const FETCH_CONNECTION_COMMAND_DONE = `${duckNamePrefix}/FETCH_CONNECTION_COMMAND_DONE`
export const FETCH_CONNECTION_COMMAND_ERROR = `${duckNamePrefix}/FETCH_CONNECTION_COMMAND_ERROR`

export const UPDATE_SERVER = `${duckNamePrefix}/UPDATE_SERVER`
export const UPDATE_SERVER_DONE = `${duckNamePrefix}/UPDATE_SERVER_DONE`
export const UPDATE_SERVER_ERROR = `${duckNamePrefix}/UPDATE_SERVER_ERROR`

export const RESET_OPENED_SERVER_DATA = `${duckNamePrefix}/RESET_OPENED_SERVER_DATA`
export const RESET_OPENED_SERVER_DONE = `${duckNamePrefix}/RESET_OPENED_SERVER_DONE`
export const RESET_OPENED_SERVER_ERROR = `${duckNamePrefix}/RESET_OPENED_SERVER_ERROR`

export const RESET_SERVERS_DATA = `${duckNamePrefix}/RESET_SERVERS_DATA`
export const RESET_SERVERS_DONE = `${duckNamePrefix}/RESET_SERVERS_DONE`
export const RESET_SERVERS_ERROR = `${duckNamePrefix}/RESET_SERVERS_ERROR`

export const RESET_SERVERS = `${duckNamePrefix}/RESET_SERVERS`

// Redux Actions (format: { type, payload })
export const addServerToProject = createAction(ADD_SERVER)
export const addServerToProjectDone = createAction(ADD_SERVER_DONE)
export const addServerToProjectError = createAction(ADD_SERVER_ERROR)

export const fetchServerById = createAction(FETCH_SERVER_BY_ID)
export const fetchServerByIdDone = createAction(FETCH_SERVER_BY_ID_DONE)
export const fetchServerByIdError = createAction(FETCH_SERVER_BY_ID_ERROR)

export const fetchServersByProjectId = createAction(FETCH_SERVERS_BY_PROJECT_ID)
export const fetchServersByProjectIdDone = createAction(FETCH_SERVERS_BY_PROJECT_ID_DONE)
export const fetchServersByProjectIdError = createAction(FETCH_SERVERS_BY_PROJECT_ID_ERROR)

export const fetchListEnvironmentServers = createAction(FETCH_LIST_ENVIRONMENT_SERVERS)
export const fetchListEnvironmentServersDone = createAction(FETCH_LIST_ENVIRONMENT_SERVERS_DONE)
export const fetchListEnvironmentServersError = createAction(FETCH_LIST_ENVIRONMENT_SERVERS_ERROR)

export const fetchConnectionCommand = createAction(FETCH_CONNECTION_COMMAND)
export const fetchConnectionCommandDone = createAction(FETCH_CONNECTION_COMMAND_DONE)
export const fetchConnectionCommandError = createAction(FETCH_CONNECTION_COMMAND_ERROR)

export const updateServer = createAction(UPDATE_SERVER)
export const updateServerDone = createAction(UPDATE_SERVER_DONE)
export const updateServerError = createAction(UPDATE_SERVER_ERROR)

export const resetOpenedServerData = createAction(RESET_OPENED_SERVER_DATA)
export const resetOpenedServerDone = createAction(RESET_OPENED_SERVER_DONE)
export const resetOpenedServerError = createAction(RESET_OPENED_SERVER_ERROR)

export const resetServersData = createAction(RESET_SERVERS_DATA)
export const resetServersDone = createAction(RESET_SERVERS_DONE)
export const resetServersError = createAction(RESET_SERVERS_ERROR)
