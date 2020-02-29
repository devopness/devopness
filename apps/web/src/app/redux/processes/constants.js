import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROCESSES'

// Redux Types
export const FETCH_PROCESSES = `${duckNamePrefix}/FETCH_PROCESSES`
export const FETCH_PROCESSES_DONE = `${duckNamePrefix}/FETCH_PROCESSES_DONE`
export const FETCH_PROCESSES_ERROR = `${duckNamePrefix}/FETCH_PROCESSES_ERROR`

export const ADD_PROCESS = `${duckNamePrefix}/ADD_PROCESSES`
export const ADD_PROCESS_DONE = `${duckNamePrefix}/ADD_PROCESS_DONE`
export const ADD_PROCESS_ERROR = `${duckNamePrefix}/ADD_PROCESS_ERROR`

export const DELETE_PROCESS = `${duckNamePrefix}/DELETE_PROCESS`
export const DELETE_PROCESS_DONE = `${duckNamePrefix}/DELETE_PROCESS_DONE`
export const DELETE_PROCESS_ERROR = `${duckNamePrefix}/DELETE_PROCESS_ERROR`

export const RESET_PROCESSES_ERROR = `${duckNamePrefix}/RESET_PROCESSES_ERROR`
export const RESET_PROCESSES_SUCCESS = `${duckNamePrefix}/RESET_PROCESSES_SUCCESS`

// Redux Actions (format: { type, payload })
export const fetchSSHKeys = createAction(FETCH_PROCESSES)
export const fetchSSHKeysDone = createAction(FETCH_PROCESSES_DONE)
export const fetchSSHKeysError = createAction(FETCH_PROCESSES_ERROR)

export const addProcess = createAction(ADD_PROCESS)
export const addProcessDone = createAction(ADD_PROCESS_DONE)
export const addProcessError = createAction(ADD_PROCESS_ERROR)

export const deleteProcess = createAction(DELETE_PROCESS)
export const deleteProcessDone = createAction(DELETE_PROCESS_DONE)
export const deleteProcessError = createAction(DELETE_PROCESS_ERROR)

export const resetSSHKeysError = createAction(RESET_PROCESSES_ERROR)
export const resetSSHKeysSuccess = createAction(RESET_PROCESSES_SUCCESS)
