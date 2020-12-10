import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'ACTIONS'

export const POLLING_INTERVAL = 10 * 1000 // seconds

// Redux Types
export const SET_ACTION_LIST = `${duckNamePrefix}/SET_ACTION_LIST`
export const SET_ERROR_LIST = `${duckNamePrefix}/SET_ERROR_LIST`
export const STOP_POLLING = `${duckNamePrefix}/STOP_POLLING`
export const START_POLLING = `${duckNamePrefix}/START_POLLING`

export const STOP_POLLING_OPENED_ACTION = `${duckNamePrefix}/STOP_POLLING_OPENED_ACTION`
export const START_POLLING_OPENED_ACTION = `${duckNamePrefix}/START_POLLING_OPENED_ACTION`
export const SET_OPENED_ACTION = `${duckNamePrefix}/SET_OPENED_ACTION`
export const SET_ERROR_OPENED_ACTION = `${duckNamePrefix}/SET_ERROR_OPENED_ACTION`
export const RESET_OPENED_ACTION = `${duckNamePrefix}/RESET_OPENED_ACTION`

// Redux Actions: () => ({ type, payload })
export const stopPolling = createAction(STOP_POLLING)
export const startPolling = createAction(START_POLLING)
export const setActionList = createAction(SET_ACTION_LIST)
export const setErrorList = createAction(SET_ERROR_LIST)

export const stopPollingOpenedAction = createAction(STOP_POLLING_OPENED_ACTION)
export const startPollingOpenedAction = createAction(START_POLLING_OPENED_ACTION)
export const setOpenedAction = createAction(SET_OPENED_ACTION)
export const setErrorOpenedAction = createAction(SET_ERROR_OPENED_ACTION)
export const resetOpenedAction = createAction(RESET_OPENED_ACTION)
