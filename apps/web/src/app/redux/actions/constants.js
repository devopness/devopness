import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'ACTIONS'

export const POLLING_INTERVAL = 10 * 1000 // seconds

// Redux Types
export const SET_ACTION_LIST = `${duckNamePrefix}/SET_ACTION_LIST`
export const SET_ACTION_LIST_ERROR = `${duckNamePrefix}/SET_ACTION_LIST_ERROR`
export const STOP_POLLING = `${duckNamePrefix}/STOP_POLLING`
export const START_POLLING = `${duckNamePrefix}/START_POLLING`

export const STOP_POLLING_OPENED_ACTION = `${duckNamePrefix}/STOP_POLLING_OPENED_ACTION`
export const START_POLLING_OPENED_ACTION = `${duckNamePrefix}/START_POLLING_OPENED_ACTION`
export const SET_OPENED_ACTION = `${duckNamePrefix}/SET_OPENED_ACTION`
export const SET_OPENED_ACTION_ERROR = `${duckNamePrefix}/SET_OPENED_ACTION_ERROR`
export const RESET_OPENED_ACTION = `${duckNamePrefix}/RESET_OPENED_ACTION`

// Redux Actions: () => ({ type, payload })
export const stopPolling = createAction(STOP_POLLING)
export const startPolling = createAction(START_POLLING)
export const setActionList = createAction(SET_ACTION_LIST)
export const setActionListError = createAction(SET_ACTION_LIST_ERROR)

export const stopPollingOpenedAction = createAction(STOP_POLLING_OPENED_ACTION)
export const startPollingOpenedAction = createAction(
  START_POLLING_OPENED_ACTION,
)
export const setOpenedAction = createAction(SET_OPENED_ACTION)
export const setOpenedActionError = createAction(SET_OPENED_ACTION_ERROR)
