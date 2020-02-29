import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ACTIONS'

export const POLLING_INTERVAL = 10 * 1000 // seconds

// Redux Types
export const SET_ACTION_LIST = `${duckNamePrefix}/SET_ACTION_LIST`
export const SET_ERROR_LIST = `${duckNamePrefix}/SET_ERROR_LIST`
export const STOP_POLLING = `${duckNamePrefix}/STOP_POLLING`
export const START_POLLING = `${duckNamePrefix}/START_POLLING`

// Redux Actions: () => ({ type, payload })
export const setActionList = createAction(SET_ACTION_LIST)
export const setErrorList = createAction(SET_ERROR_LIST)
export const stopPolling = createAction(STOP_POLLING)
export const startPolling = createAction(START_POLLING)
