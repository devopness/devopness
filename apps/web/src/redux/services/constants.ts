import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'SERVICES'

export const FETCH_SERVICES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID`
export const FETCH_SERVICES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID_ERROR`
export const FETCH_SERVICES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID_DONE`

export const RELOAD_SERVICE_BY_ID = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID`
export const RELOAD_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID_ERROR`
export const RELOAD_SERVICE_BY_ID_DONE = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID_DONE`

export const RESTART_SERVICE_BY_ID = `${duckNamePrefix}/RESTART_SERVICE_BY_ID`
export const RESTART_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/RESTART_SERVICE_BY_ID_ERROR`
export const RESTART_SERVICE_BY_ID_DONE = `${duckNamePrefix}/RESTART_SERVICE_BY_ID_DONE`

export const UPDATE_STATUS_SERVICE_BY_ID = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID`
export const UPDATE_STATUS_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID_ERROR`
export const UPDATE_STATUS_SERVICE_BY_ID_DONE = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID_DONE`

export const SERVICE_ACTION_STATUS_STEP_LOG = `${duckNamePrefix}/SERVICE_ACTION_STATUS_STEP_LOG`
export const SERVICE_ACTION_STATUS_STEP_LOG_DONE = `${duckNamePrefix}/SERVICE_ACTION_STATUS_STEP_LOG_DONE`
export const SERVICE_ACTION_STATUS_STEP_LOG_ERROR = `${duckNamePrefix}/SERVICE_ACTION_STATUS_STEP_LOG_ERROR`

export const SERVICE_ACTION_RELOAD_STEP_LOG = `${duckNamePrefix}/SERVICE_ACTION_RELOAD_STEP_LOG`
export const SERVICE_ACTION_RELOAD_STEP_LOG_DONE = `${duckNamePrefix}/SERVICE_ACTION_RELOAD_STEP_LOG_DONE`
export const SERVICE_ACTION_RELOAD_STEP_LOG_ERROR = `${duckNamePrefix}/SERVICE_ACTION_RELOAD_STEP_LOG_ERROR`

export const SERVICE_ACTION_RESTART_STEP_LOG = `${duckNamePrefix}/SERVICE_ACTION_RESTART_STEP_LOG`
export const SERVICE_ACTION_RESTART_STEP_LOG_DONE = `${duckNamePrefix}/SERVICE_ACTION_RESTART_STEP_LOG_DONE`
export const SERVICE_ACTION_RESTART_STEP_LOG_ERROR = `${duckNamePrefix}/SERVICE_ACTION_RESTART_STEP_LOG_ERROR`

export const RESET_SERVICE_ACTIONS_STEP_LOG_DATA = `${duckNamePrefix}/RESET_SERVICE_ACTIONS_STEP_LOG_DATA`

export const RESET_SERVICES_DATA = `${duckNamePrefix}/RESET_SERVICES_DATA`
export const RESET_SERVICE_DATA = `${duckNamePrefix}/RESET_SERVICE_DATA`
export const RESET_SERVICE_ACTIONS = `${duckNamePrefix}/RESET_SERVICE_ACTIONS`

export const FETCH_SERVICE_BY_ID = `${duckNamePrefix}/FETCH_SERVICE_BY_ID`
export const FETCH_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/FETCH_SERVICE_BY_ID_ERROR`
export const FETCH_SERVICE_BY_ID_DONE = `${duckNamePrefix}/FETCH_SERVICE_BY_ID_DONE`

export const DELETE_SERVICE_BY_ID = `${duckNamePrefix}/DELETE_SERVICE_BY_ID`
export const DELETE_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/DELETE_SERVICE_BY_ID_ERROR`
export const DELETE_SERVICE_BY_ID_DONE = `${duckNamePrefix}/DELETE_SERVICE_BY_ID_DONE`

export const ADD_SERVICES_TO_PROJECT = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT`
export const ADD_SERVICES_TO_PROJECT_ERROR = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_ERROR`
export const ADD_SERVICES_TO_PROJECT_DONE = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_DONE`

export const fetchServiceById = createAction(FETCH_SERVICE_BY_ID)
export const fetchServiceByIdError = createAction(FETCH_SERVICE_BY_ID_ERROR)
export const fetchServiceByIdDone = createAction(FETCH_SERVICE_BY_ID_DONE)

export const deleteServiceById = createAction(DELETE_SERVICE_BY_ID)
export const deleteServiceByIdError = createAction(DELETE_SERVICE_BY_ID_ERROR)
export const deleteServiceByIdDone = createAction(DELETE_SERVICE_BY_ID_DONE)

export const addServiceToProject = createAction(ADD_SERVICES_TO_PROJECT)
export const addServiceToProjectError = createAction(ADD_SERVICES_TO_PROJECT_ERROR)
export const addServiceToProjectDone = createAction(ADD_SERVICES_TO_PROJECT_DONE)

export const fetchServicesByProjectId = createAction(FETCH_SERVICES_BY_PROJECT_ID)
export const fetchServicesByProjectIdError = createAction(FETCH_SERVICES_BY_PROJECT_ID_ERROR)
export const fetchServicesByProjectIdDone = createAction(FETCH_SERVICES_BY_PROJECT_ID_DONE)

export const reloadServiceById = createAction(RELOAD_SERVICE_BY_ID)
export const reloadServiceByIdError = createAction(RELOAD_SERVICE_BY_ID_ERROR)
export const reloadServiceByIdDone = createAction(RELOAD_SERVICE_BY_ID_DONE)

export const restartServiceById = createAction(RESTART_SERVICE_BY_ID)
export const restartServiceByIdError = createAction(RESTART_SERVICE_BY_ID_ERROR)
export const restartServiceByIdDone = createAction(RESTART_SERVICE_BY_ID_DONE)

export const updateStatusServiceById = createAction(UPDATE_STATUS_SERVICE_BY_ID)
export const updateStatusServiceByIdDone = createAction(UPDATE_STATUS_SERVICE_BY_ID_DONE)
export const updateStatusServiceByIdError = createAction(UPDATE_STATUS_SERVICE_BY_ID_ERROR)

export const resetServicesData = createAction(RESET_SERVICES_DATA)
export const resetServiceData = createAction(RESET_SERVICE_DATA)
export const resetServiceActions = createAction(RESET_SERVICE_ACTIONS)

export const fetchServiceActionStatusStepLog = createAction(SERVICE_ACTION_STATUS_STEP_LOG)
export const fetchServiceActionStatusStepLogDone = createAction(SERVICE_ACTION_STATUS_STEP_LOG_DONE)
export const fetchServiceActionStatusStepLogError = createAction(SERVICE_ACTION_STATUS_STEP_LOG_ERROR)

export const fetchServiceActionRestartStepLog = createAction(SERVICE_ACTION_RESTART_STEP_LOG)
export const fetchServiceActionRestartStepLogDone = createAction(SERVICE_ACTION_RESTART_STEP_LOG_DONE)
export const fetchServiceActionRestartStepLogError = createAction(SERVICE_ACTION_RESTART_STEP_LOG_ERROR)

export const fetchServiceActionReloadStepLog = createAction(SERVICE_ACTION_RELOAD_STEP_LOG)
export const fetchServiceActionReloadStepLogDone = createAction(SERVICE_ACTION_RELOAD_STEP_LOG_DONE)
export const fetchServiceActionReloadStepLogError = createAction(SERVICE_ACTION_RELOAD_STEP_LOG_ERROR)

export const resetServiceActionsStepLog = createAction(RESET_SERVICE_ACTIONS_STEP_LOG_DATA)

export type Actions = CreateActionProps
