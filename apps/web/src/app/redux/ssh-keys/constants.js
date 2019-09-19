import { createAction } from 'app/redux/ssh-keys/app/helpers/redux'

const duckNamePrefix = 'SSH_KEYS'

// Redux Types
export const FETCH_SSH_KEYS = `${duckNamePrefix}/FETCH_SSH_KEYS`
export const FETCH_SSH_KEYS_DONE = `${duckNamePrefix}/FETCH_SSH_KEYS_DONE`
export const FETCH_SSH_KEYS_ERROR = `${duckNamePrefix}/FETCH_SSH_KEYS_ERROR`

export const ADD_SSH_KEYS = `${duckNamePrefix}/ADD_SSH_KEYS`
export const ADD_SSH_KEYS_DONE = `${duckNamePrefix}/ADD_SSH_KEYS_DONE`
export const ADD_SSH_KEYS_ERROR = `${duckNamePrefix}/ADD_SSH_KEYS_ERROR`

export const DELETE_SSH_KEYS = `${duckNamePrefix}/DELETE_SSH_KEYS`
export const DELETE_SSH_KEYS_DONE = `${duckNamePrefix}/DELETE_SSH_KEYS_DONE`
export const DELETE_SSH_KEYS_ERROR = `${duckNamePrefix}/DELETE_SSH_KEYS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchSshKeys = createAction(FETCH_SSH_KEYS)
export const fetchSshKeysDone = createAction(FETCH_SSH_KEYS_DONE)
export const fetchSshKeysError = createAction(FETCH_SSH_KEYS_ERROR)

export const addSshKeys = createAction(ADD_SSH_KEYS)
export const addSshKeysDone = createAction(ADD_SSH_KEYS_DONE)
export const addSshKeysError = createAction(ADD_SSH_KEYS_ERROR)

export const deleteSshKeys = createAction(DELETE_SSH_KEYS)
export const deleteSshKeysDone = createAction(DELETE_SSH_KEYS_DONE)
export const deleteSshKeysError = createAction(DELETE_SSH_KEYS_ERROR)
