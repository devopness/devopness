import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ACTIONS'

// Redux Types
export const FETCH_ACTIONS = `${duckNamePrefix}/FETCH_ACTIONS`
export const FETCH_ACTIONS_DONE = `${duckNamePrefix}/FETCH_ACTIONS_DONE`
export const FETCH_ACTIONS_ERROR = `${duckNamePrefix}/FETCH_ACTIONS_ERROR`

export const RESET_ACTIONS_ERROR = `${duckNamePrefix}/RESET_ACTIONS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchActions = createAction(FETCH_ACTIONS)
export const fetchActionsDone = createAction(FETCH_ACTIONS_DONE)
export const fetchActionsError = createAction(FETCH_ACTIONS_ERROR)

export const resetActionsError = createAction(RESET_ACTIONS_ERROR)
