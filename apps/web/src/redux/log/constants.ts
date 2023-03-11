import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'LOGS'

export const FETCH_ACTION_LOG = `${duckNamePrefix}/FETCH_ACTION_LOG`
export const FETCH_ACTION_LOG_DONE = `${duckNamePrefix}/FETCH_ACTION_LOG_DONE`
export const FETCH_ACTION_LOG_ERROR = `${duckNamePrefix}/FETCH_ACTION_LOG_ERROR`

export const RESET_OPENED_ACTION_LOG = `${duckNamePrefix}/RESET_OPENED_ACTION_LOG`

export const FETCH_ACTION_STEP_LOG = `${duckNamePrefix}/FETCH_ACTION_STEP_LOG`
export const FETCH_ACTION_STEP_LOG_DONE = `${duckNamePrefix}/FETCH_ACTION_STEP_LOG_DONE`
export const FETCH_ACTION_STEP_LOG_ERROR = `${duckNamePrefix}/FETCH_ACTION_STEP_LOG_ERROR`

export const RESET_OPENED_ACTION_STEP_LOG = `${duckNamePrefix}/RESET_OPENED_ACTION_STEP_LOG`

export const fetchActionLog = createAction(FETCH_ACTION_LOG)
export const fetchActionLogDone = createAction(FETCH_ACTION_LOG_DONE)
export const fetchActionLogError = createAction(FETCH_ACTION_LOG_ERROR)

export const resetOpenedActionLog = createAction(RESET_OPENED_ACTION_LOG)

export const fetchActionStepLog = createAction(FETCH_ACTION_STEP_LOG)
export const fetchActionStepLogDone = createAction(FETCH_ACTION_STEP_LOG_DONE)
export const fetchActionStepLogError = createAction(FETCH_ACTION_STEP_LOG_ERROR)

export const resetOpenedActionStepLog = createAction(
  RESET_OPENED_ACTION_STEP_LOG
)

export type Actions = CreateActionProps
