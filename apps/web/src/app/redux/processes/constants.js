import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROCESSES'

// Redux Types
export const SET_PROCESSES = `${duckNamePrefix}/SET_PROCESSES`

export const FETCH_PROCESSES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_PROCESSES_BY_PROJECT_ID`
export const FETCH_PROCESSES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_PROCESSES_BY_PROJECT_ID_DONE`
export const FETCH_PROCESSES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_PROCESSES_BY_PROJECT_ID_ERROR`

export const ADD_PROCESS = `${duckNamePrefix}/ADD_PROCESSES`
export const ADD_PROCESS_DONE = `${duckNamePrefix}/ADD_PROCESS_DONE`
export const ADD_PROCESS_ERROR = `${duckNamePrefix}/ADD_PROCESS_ERROR`

export const DELETE_PROCESS = `${duckNamePrefix}/DELETE_PROCESS`
export const DELETE_PROCESS_DONE = `${duckNamePrefix}/DELETE_PROCESS_DONE`
export const DELETE_PROCESS_ERROR = `${duckNamePrefix}/DELETE_PROCESS_ERROR`

export const RESET_PROCESSES_ERROR = `${duckNamePrefix}/RESET_PROCESSES_ERROR`
export const RESET_PROCESSES_SUCCESS = `${duckNamePrefix}/RESET_PROCESSES_SUCCESS`

// Redux Actions (format: { type, payload })
export const setProcesses = createAction(SET_PROCESSES)

export const fetchProcessesByProjectId = createAction(FETCH_PROCESSES_BY_PROJECT_ID)
export const fetchProcessesByProjectIdDone = createAction(FETCH_PROCESSES_BY_PROJECT_ID_DONE)
export const fetchProcessesByProjectIdError = createAction(FETCH_PROCESSES_BY_PROJECT_ID_ERROR)

export const addProcess = createAction(ADD_PROCESS)
export const addProcessDone = createAction(ADD_PROCESS_DONE)
export const addProcessError = createAction(ADD_PROCESS_ERROR)

export const deleteProcess = createAction(DELETE_PROCESS)
export const deleteProcessDone = createAction(DELETE_PROCESS_DONE)
export const deleteProcessError = createAction(DELETE_PROCESS_ERROR)

export const resetProcessesError = createAction(RESET_PROCESSES_ERROR)
export const resetProcessesSuccess = createAction(RESET_PROCESSES_SUCCESS)
