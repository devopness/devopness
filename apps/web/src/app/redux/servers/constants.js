import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'SERVERS'

export const SECONDS = 5

// Redux Types
export const FETCH_SERVER_LIST = `${duckNamePrefix}/FETCH_SERVER_LIST`
export const FETCH_SERVER_LIST_DONE = `${duckNamePrefix}/FETCH_SERVER_LIST_DONE`
export const CREATE_SERVER = `${duckNamePrefix}/CREATE_SERVER`
export const CREATE_SERVER_DONE = `${duckNamePrefix}/CREATE_SERVER_DONE`
export const GET_SERVER_COMMAND = `${duckNamePrefix}/GET_SERVER_COMMAND`
export const GET_SERVER_COMMAND_DONE = `${duckNamePrefix}/GET_SERVER_COMMAND_DONE`
export const START_STATUS_POOLING = `${duckNamePrefix}/START_STATUS_POOLING`
export const STOP_STATUS_POOLING = `${duckNamePrefix}/STOP_STATUS_POOLING`

export const SET_ERRORS = `${duckNamePrefix}/SET_ERRORS`

// Redux Actions (format: { type, payload })
export const createServer = createAction(CREATE_SERVER)
export const createServerDone = createAction(CREATE_SERVER_DONE)
export const fetchServerList = createAction(FETCH_SERVER_LIST)
export const fetchServerListDone = createAction(FETCH_SERVER_LIST_DONE)
export const getServerCommand = createAction(GET_SERVER_COMMAND)
export const getServerCommandDone = createAction(GET_SERVER_COMMAND_DONE)
export const setRequestErrors = createAction(SET_ERRORS)
export const startStatusPooling = createAction(START_STATUS_POOLING)
export const stopStatusPooling = createAction(STOP_STATUS_POOLING)
