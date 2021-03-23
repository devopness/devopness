import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'DAEMONS'

export const FETCH_DAEMONS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID`
export const FETCH_DAEMONS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID_DONE`
export const FETCH_DAEMONS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_DAEMONS_BY_PROJECT_ID_ERROR`

export const FETCH_LIST_ENVIRONMENT_DAEMONS = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_DAEMONS`
export const FETCH_LIST_ENVIRONMENT_DAEMONS_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_DAEMONS_DONE`
export const FETCH_LIST_ENVIRONMENT_DAEMONS_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_DAEMONS_ERROR`

export const FETCH_DAEMON_BY_ID = `${duckNamePrefix}/FETCH_DAEMON_BY_ID`
export const FETCH_DAEMON_BY_ID_DONE = `${duckNamePrefix}/FETCH_DAEMON_BY_ID_DONE`
export const FETCH_DAEMON_BY_ID_ERROR = `${duckNamePrefix}/FETCH_DAEMON_BY_ID_ERROR`

export const ADD_DAEMONS = `${duckNamePrefix}/ADD_DAEMONS`
export const ADD_DAEMONS_DONE = `${duckNamePrefix}/ADD_DAEMONS_DONE`
export const ADD_DAEMONS_ERROR = `${duckNamePrefix}/ADD_DAEMONS_ERROR`

export const UPDATE_DAEMON = `${duckNamePrefix}/UPDATE_DAEMON`
export const UPDATE_DAEMON_DONE = `${duckNamePrefix}/UPDATE_DAEMON_DONE`
export const UPDATE_DAEMON_ERROR = `${duckNamePrefix}/UPDATE_DAEMON_ERROR`

export const DELETE_DAEMON = `${duckNamePrefix}/DELETE_DAEMON`
export const DELETE_DAEMON_DONE = `${duckNamePrefix}/DELETE_DAEMON_DONE`
export const DELETE_DAEMON_ERROR = `${duckNamePrefix}/DELETE_DAEMON_ERROR`

export const RESET_DAEMONS_ERROR = `${duckNamePrefix}/RESET_DAEMONS_ERROR`
export const RESET_DAEMONS_SUCCESS = `${duckNamePrefix}/RESET_DAEMONS_SUCCESS`
export const RESET_DAEMONS_DATA = `${duckNamePrefix}/RESET_DAEMONS_DATA`

export const RESET_OPENED_DAEMON_ERROR = `${duckNamePrefix}/RESET_OPENED_DAEMON_ERROR`
export const RESET_OPENED_DAEMON_SUCCESS = `${duckNamePrefix}/RESET_OPENED_DAEMON_SUCCESS`
export const RESET_OPENED_DAEMON_DATA = `${duckNamePrefix}/RESET_OPENED_DAEMON_DATA`

export const fetchDaemonsByProjectId = createAction(FETCH_DAEMONS_BY_PROJECT_ID)
export const fetchDaemonsByProjectIdDone = createAction(
  FETCH_DAEMONS_BY_PROJECT_ID_DONE,
)
export const fetchDaemonsByProjectIdError = createAction(
  FETCH_DAEMONS_BY_PROJECT_ID_ERROR,
)

export const fetchListEnvironmentDaemons = createAction(
  FETCH_LIST_ENVIRONMENT_DAEMONS,
)
export const fetchListEnvironmentDaemonsDone = createAction(
  FETCH_LIST_ENVIRONMENT_DAEMONS_DONE,
)
export const fetchListEnvironmentDaemonsError = createAction(
  FETCH_LIST_ENVIRONMENT_DAEMONS_ERROR,
)

export const fetchDaemonById = createAction(FETCH_DAEMON_BY_ID)
export const fetchDaemonByIdDone = createAction(FETCH_DAEMON_BY_ID_DONE)
export const fetchDaemonByIdError = createAction(FETCH_DAEMON_BY_ID_ERROR)

export const addDaemons = createAction(ADD_DAEMONS)
export const addDaemonsDone = createAction(ADD_DAEMONS_DONE)
export const addDaemonsError = createAction(ADD_DAEMONS_ERROR)

export const updateDaemon = createAction(UPDATE_DAEMON)
export const updateDaemonDone = createAction(UPDATE_DAEMON_DONE)
export const updateDaemonError = createAction(UPDATE_DAEMON_ERROR)

export const deleteDaemon = createAction(DELETE_DAEMON)
export const deleteDaemonDone = createAction(DELETE_DAEMON_DONE)
export const deleteDaemonError = createAction(DELETE_DAEMON_ERROR)

export const resetDaemonsError = createAction(RESET_DAEMONS_ERROR)
export const resetDaemonsSuccess = createAction(RESET_DAEMONS_SUCCESS)
export const resetDaemonsData = createAction(RESET_DAEMONS_DATA)

export const resetOpenedDaemonError = createAction(RESET_OPENED_DAEMON_ERROR)
export const resetOpenedDaemonSuccess = createAction(
  RESET_OPENED_DAEMON_SUCCESS
)
export const resetOpenedDaemonData = createAction(RESET_OPENED_DAEMON_DATA)
