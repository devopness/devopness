import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'SERVERS'

export const SECONDS = 5

// Redux Types
export const CREATE_SERVER = `${duckNamePrefix}/CREATE_SERVER`
export const CREATE_SERVER_DONE = `${duckNamePrefix}/CREATE_SERVER_DONE`
export const CREATE_SERVER_ERROR = `${duckNamePrefix}/CREATE_SERVER_ERROR`

export const FETCH_SERVERS = `${duckNamePrefix}/FETCH_SERVERS`
export const FETCH_SERVERS_DONE = `${duckNamePrefix}/FETCH_SERVERS_DONE`
export const FETCH_SERVERS_ERROR = `${duckNamePrefix}/FETCH_SERVERS_ERROR`

export const GET_CONNECTION_COMMAND = `${duckNamePrefix}/GET_CONNECTION_COMMAND`
export const GET_CONNECTION_COMMAND_DONE = `${duckNamePrefix}/GET_CONNECTION_COMMAND_DONE`
export const GET_CONNECTION_COMMAND_ERROR = `${duckNamePrefix}/GET_CONNECTION_COMMAND_ERROR`

export const START_STATUS_POOLING = `${duckNamePrefix}/START_STATUS_POOLING`
export const STOP_STATUS_POOLING = `${duckNamePrefix}/STOP_STATUS_POOLING`

// Redux Actions (format: { type, payload })
export const createServer = createAction(CREATE_SERVER)
export const createServerDone = createAction(CREATE_SERVER_DONE)
export const createServerError = createAction(CREATE_SERVER_ERROR)

export const fetchServers = createAction(FETCH_SERVERS)
export const fetchServersDone = createAction(FETCH_SERVERS_DONE)
export const fetchServersError = createAction(FETCH_SERVERS_ERROR)

export const getConnectionCommand = createAction(GET_CONNECTION_COMMAND)
export const getConnectionCommandDone = createAction(GET_CONNECTION_COMMAND_DONE)
export const getConnectionCommandError = createAction(GET_CONNECTION_COMMAND_ERROR)

export const startStatusPooling = createAction(START_STATUS_POOLING)
export const stopStatusPooling = createAction(STOP_STATUS_POOLING)
