import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'SERVERS'

export const SECONDS = 5

// Redux Types
export const SET_SERVERS = `${duckNamePrefix}/SET_SERVERS`

export const CREATE_SERVER = `${duckNamePrefix}/CREATE_SERVER`
export const CREATE_SERVER_DONE = `${duckNamePrefix}/CREATE_SERVER_DONE`
export const CREATE_SERVER_ERROR = `${duckNamePrefix}/CREATE_SERVER_ERROR`

export const FETCH_SERVERS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID`
export const FETCH_SERVERS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID_DONE`
export const FETCH_SERVERS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_SERVERS_BY_PROJECT_ID_ERROR`
export const FETCH_SERVER_BY_ID = `${duckNamePrefix}/FETCH_SERVER_BY_ID`
export const FETCH_SERVER_BY_ID_ERROR = `${duckNamePrefix}/FETCH_SERVER_BY_ID_ERROR`
export const GET_CONNECTION_COMMAND = `${duckNamePrefix}/GET_CONNECTION_COMMAND`
export const GET_CONNECTION_COMMAND_DONE = `${duckNamePrefix}/GET_CONNECTION_COMMAND_DONE`
export const GET_CONNECTION_COMMAND_ERROR = `${duckNamePrefix}/GET_CONNECTION_COMMAND_ERROR`

export const DELETE_SERVERS = `${duckNamePrefix}/DELETE_SERVERS`
export const DELETE_SERVERS_DONE = `${duckNamePrefix}/DELETE_SERVERS_DONE`
export const DELETE_SERVERS_ERROR = `${duckNamePrefix}/DELETE_SERVERS_ERROR`

export const SET_OPENED_SERVER = `${duckNamePrefix}/SET_OPENED_SERVER`
export const SELECT_OPENED_SERVER = `${duckNamePrefix}/SELECT_OPENED_SERVER`
export const RESET_OPENED_SERVER = `${duckNamePrefix}/RESET_OPENED_SERVER`
export const RESET_SERVERS = `${duckNamePrefix}/RESET_SERVERS`

// Redux Actions (format: { type, payload })
export const setServers = createAction(SET_SERVERS)

export const createServer = createAction(CREATE_SERVER)
export const createServerDone = createAction(CREATE_SERVER_DONE)
export const createServerError = createAction(CREATE_SERVER_ERROR)

export const fetchServersByProjectId = createAction(FETCH_SERVERS_BY_PROJECT_ID)
export const fetchServersByProjectIdDone = createAction(FETCH_SERVERS_BY_PROJECT_ID_DONE)
export const fetchServersByProjectIdError = createAction(FETCH_SERVERS_BY_PROJECT_ID_ERROR)
export const fetchServerById = createAction(FETCH_SERVER_BY_ID)
export const fetchServerByIdError = createAction(FETCH_SERVER_BY_ID_ERROR)

export const getConnectionCommand = createAction(GET_CONNECTION_COMMAND)
export const getConnectionCommandDone = createAction(GET_CONNECTION_COMMAND_DONE)
export const getConnectionCommandError = createAction(GET_CONNECTION_COMMAND_ERROR)

export const setOpenedServer = createAction(SET_OPENED_SERVER)
export const selectOpenedServer = createAction(SELECT_OPENED_SERVER)
export const resetOpenedServer = createAction(RESET_OPENED_SERVER)
export const resetServers = createAction(RESET_SERVERS)

export const deleteServers = createAction(DELETE_SERVERS)
export const deleteServersDone = createAction(DELETE_SERVERS_DONE)
export const deleteServersError = createAction(DELETE_SERVERS_ERROR)
