import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'DAEMONS'

// Redux Types
export const SET_DAEMONS = `${duckNamePrefix}/SET_DAEMONS`

export const FETCH_DAEMONS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID`
export const FETCH_DAEMONS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID_DONE`
export const FETCH_DAEMONS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID_ERROR`

export const FETCH_DAEMONS_BY_ID = `${duckNamePrefix}/FETCH_DAEMONS_BY_ID`
export const FETCH_DAEMONS_BY_ID_DONE = `${duckNamePrefix}/FETCH_DAEMONS_BY_ID_DONE`
export const FETCH_DAEMONS_BY_ID_ERROR = `${duckNamePrefix}/FETCH_DAEMONS_BY_ID_ERROR`

export const ADD_DAEMONS = `${duckNamePrefix}/ADD_DAEMONS`
export const ADD_DAEMONS_DONE = `${duckNamePrefix}/ADD_DAEMONS_DONE`
export const ADD_DAEMONS_ERROR = `${duckNamePrefix}/ADD_DAEMONS_ERROR`

export const DELETE_DAEMONS = `${duckNamePrefix}/DELETE_DAEMONS`
export const DELETE_DAEMONS_DONE = `${duckNamePrefix}/DELETE_DAEMONS_DONE`
export const DELETE_DAEMONS_ERROR = `${duckNamePrefix}/DELETE_DAEMONS_ERROR`

export const RESET_DAEMONS_ERROR = `${duckNamePrefix}/RESET_DAEMONS_ERROR`
export const RESET_DAEMONS_SUCCESS = `${duckNamePrefix}/RESET_DAEMONS_SUCCESS`
export const RESET_DAEMONS_DATA = `${duckNamePrefix}/RESET_DAEMONS_DATA`

// Redux Actions (format: { type, payload })
export const setDaemons = createAction(SET_DAEMONS)

export const fetchDaemonsByProjectId = createAction(FETCH_DAEMONS_BY_PROJECT_ID)
export const fetchDaemonsByProjectIdDone = createAction(FETCH_DAEMONS_BY_PROJECT_ID_DONE)
export const fetchDaemonsByProjectIdError = createAction(FETCH_DAEMONS_BY_PROJECT_ID_ERROR)

export const fetchDaemonsById = createAction(FETCH_DAEMONS_BY_ID)
export const fetchDaemonsByIdDone = createAction(FETCH_DAEMONS_BY_ID_DONE)
export const fetchDaemonsByIdError = createAction(FETCH_DAEMONS_BY_ID_ERROR)

export const addDaemons = createAction(ADD_DAEMONS)
export const addDaemonsDone = createAction(ADD_DAEMONS_DONE)
export const addDaemonsError = createAction(ADD_DAEMONS_ERROR)

export const deleteDaemons = createAction(DELETE_DAEMONS)
export const deleteDaemonsDone = createAction(DELETE_DAEMONS_DONE)
export const deleteDaemonsError = createAction(DELETE_DAEMONS_ERROR)

export const resetDaemonsError = createAction(RESET_DAEMONS_ERROR)
export const resetDaemonsSuccess = createAction(RESET_DAEMONS_SUCCESS)
export const resetDaemonsData = createAction(RESET_DAEMONS_DATA)
