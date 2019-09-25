import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ACTIONS'

// Redux Types
export const FETCH_ACTIONS = `${duckNamePrefix}/FETCH_ACTIONS`
export const FETCH_ACTIONS_DONE = `${duckNamePrefix}/FETCH_ACTIONS_DONE`
export const FETCH_ACTIONS_ERROR = `${duckNamePrefix}/FETCH_ACTIONS_ERROR`

export const RESET_ACTIONS_ERROR = `${duckNamePrefix}/RESET_ACTIONS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchSSHKeys = createAction(FETCH_ACTIONS)
export const fetchSSHKeysDone = createAction(FETCH_ACTIONS_DONE)
export const fetchSSHKeysError = createAction(FETCH_ACTIONS_ERROR)

export const resetSSHKeysError = createAction(RESET_ACTIONS_ERROR)
