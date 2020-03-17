import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'SSH_KEYS'

// Redux Types
export const SET_SSH_KEYS = `${duckNamePrefix}/SET_SSH_KEYS`

export const FETCH_SSH_KEYS = `${duckNamePrefix}/FETCH_SSH_KEYS`
export const FETCH_SSH_KEYS_DONE = `${duckNamePrefix}/FETCH_SSH_KEYS_DONE`
export const FETCH_SSH_KEYS_ERROR = `${duckNamePrefix}/FETCH_SSH_KEYS_ERROR`

export const ADD_SSH_KEYS = `${duckNamePrefix}/ADD_SSH_KEYS`
export const ADD_SSH_KEYS_DONE = `${duckNamePrefix}/ADD_SSH_KEYS_DONE`
export const ADD_SSH_KEYS_ERROR = `${duckNamePrefix}/ADD_SSH_KEYS_ERROR`

export const DELETE_SSH_KEYS = `${duckNamePrefix}/DELETE_SSH_KEYS`
export const DELETE_SSH_KEYS_DONE = `${duckNamePrefix}/DELETE_SSH_KEYS_DONE`
export const DELETE_SSH_KEYS_ERROR = `${duckNamePrefix}/DELETE_SSH_KEYS_ERROR`

export const RESET_SSH_KEYS_ERROR = `${duckNamePrefix}/RESET_SSH_KEYS_ERROR`
export const RESET_SSH_KEYS_SUCCESS = `${duckNamePrefix}/RESET_SSH_KEYS_SUCCESS`

// Redux Actions (format: { type, payload })
export const setSSHKeys = createAction(SET_SSH_KEYS)

export const fetchSSHKeys = createAction(FETCH_SSH_KEYS)
export const fetchSSHKeysDone = createAction(FETCH_SSH_KEYS_DONE)
export const fetchSSHKeysError = createAction(FETCH_SSH_KEYS_ERROR)

export const addSSHKeys = createAction(ADD_SSH_KEYS)
export const addSSHKeysDone = createAction(ADD_SSH_KEYS_DONE)
export const addSSHKeysError = createAction(ADD_SSH_KEYS_ERROR)

export const deleteSSHKeys = createAction(DELETE_SSH_KEYS)
export const deleteSSHKeysDone = createAction(DELETE_SSH_KEYS_DONE)
export const deleteSSHKeysError = createAction(DELETE_SSH_KEYS_ERROR)

export const resetSSHKeysError = createAction(RESET_SSH_KEYS_ERROR)
export const resetSSHKeysSuccess = createAction(RESET_SSH_KEYS_SUCCESS)
