import { createAction } from '../../helpers/redux'

const duckNamePrefix = 'SERVICES'

export const FETCH_SERVICES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID`
export const FETCH_SERVICES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID_ERROR`
export const FETCH_SERVICES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_SERVICES_BY_PROJECT_ID_DONE`

export const FETCH_LIST_ENVIRONMENT_SERVICES = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVICES`
export const FETCH_LIST_ENVIRONMENT_SERVICES_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVICES_ERROR`
export const FETCH_LIST_ENVIRONMENT_SERVICES_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_SERVICES_DONE`

export const FETCH_SERVICE_BY_ID = `${duckNamePrefix}/FETCH_SERVICE_BY_ID`
export const FETCH_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/FETCH_SERVICE_BY_ID_ERROR`
export const FETCH_SERVICE_BY_ID_DONE = `${duckNamePrefix}/FETCH_SERVICE_BY_ID_DONE`

export const RELOAD_SERVICE_BY_ID = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID`
export const RELOAD_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID_ERROR`
export const RELOAD_SERVICE_BY_ID_DONE = `${duckNamePrefix}/RELOAD_SERVICE_BY_ID_DONE`

export const RESTART_SERVICE_BY_ID = `${duckNamePrefix}/RESTART_SERVICE_BY_ID`
export const RESTART_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/RESTART_SERVICE_BY_ID_ERROR`
export const RESTART_SERVICE_BY_ID_DONE = `${duckNamePrefix}/RESTART_SERVICE_BY_ID_DONE`

export const UPDATE_STATUS_SERVICE_BY_ID = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID`
export const UPDATE_STATUS_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID_ERROR`
export const UPDATE_STATUS_SERVICE_BY_ID_DONE = `${duckNamePrefix}/UPDATE_STATUS_SERVICE_BY_ID_DONE`

export const UPDATE_SERVICE = `${duckNamePrefix}/UPDATE_SERVICE`
export const UPDATE_SERVICE_DONE = `${duckNamePrefix}/UPDATE_SERVICE_DONE`
export const UPDATE_SERVICE_ERROR = `${duckNamePrefix}/UPDATE_SERVICE_ERROR`

export const RESET_SERVICES_DATA = `${duckNamePrefix}/RESET_SERVICES_DATA`
export const RESET_OPENED_SERVICE_DATA = `${duckNamePrefix}/RESET_OPENED_SERVICE_DATA`
export const RESET_SERVICE_ACTIONS = `${duckNamePrefix}/RESET_SERVICE_ACTIONS`

export const DELETE_SERVICE_BY_ID = `${duckNamePrefix}/DELETE_SERVICE_BY_ID`
export const DELETE_SERVICE_BY_ID_ERROR = `${duckNamePrefix}/DELETE_SERVICE_BY_ID_ERROR`
export const DELETE_SERVICE_BY_ID_DONE = `${duckNamePrefix}/DELETE_SERVICE_BY_ID_DONE`

export const ADD_SERVICES_TO_PROJECT = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT`
export const ADD_SERVICES_TO_PROJECT_ERROR = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_ERROR`
export const ADD_SERVICES_TO_PROJECT_DONE = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_DONE`

export const fetchServiceById = createAction(FETCH_SERVICE_BY_ID)
export const fetchServiceByIdError = createAction(FETCH_SERVICE_BY_ID_ERROR)
export const fetchServiceByIdDone = createAction(FETCH_SERVICE_BY_ID_DONE)

export const fetchListEnvironmentServices = createAction(
  FETCH_LIST_ENVIRONMENT_SERVICES
)
export const fetchListEnvironmentServicesError = createAction(
  FETCH_LIST_ENVIRONMENT_SERVICES_ERROR
)
export const fetchListEnvironmentServicesDone = createAction(
  FETCH_LIST_ENVIRONMENT_SERVICES_DONE
)

export const fetchServicesByProjectId = createAction(
  FETCH_SERVICES_BY_PROJECT_ID
)
export const fetchServicesByProjectIdError = createAction(
  FETCH_SERVICES_BY_PROJECT_ID_ERROR
)
export const fetchServicesByProjectIdDone = createAction(
  FETCH_SERVICES_BY_PROJECT_ID_DONE
)

export const deleteServiceById = createAction(DELETE_SERVICE_BY_ID)
export const deleteServiceByIdError = createAction(DELETE_SERVICE_BY_ID_ERROR)
export const deleteServiceByIdDone = createAction(DELETE_SERVICE_BY_ID_DONE)

export const addServiceToProject = createAction(ADD_SERVICES_TO_PROJECT)
export const addServiceToProjectError = createAction(
  ADD_SERVICES_TO_PROJECT_ERROR
)
export const addServiceToProjectDone = createAction(
  ADD_SERVICES_TO_PROJECT_DONE
)

export const reloadServiceById = createAction(RELOAD_SERVICE_BY_ID)
export const reloadServiceByIdError = createAction(RELOAD_SERVICE_BY_ID_ERROR)
export const reloadServiceByIdDone = createAction(RELOAD_SERVICE_BY_ID_DONE)

export const restartServiceById = createAction(RESTART_SERVICE_BY_ID)
export const restartServiceByIdError = createAction(RESTART_SERVICE_BY_ID_ERROR)
export const restartServiceByIdDone = createAction(RESTART_SERVICE_BY_ID_DONE)

export const updateStatusServiceById = createAction(UPDATE_STATUS_SERVICE_BY_ID)
export const updateStatusServiceByIdDone = createAction(
  UPDATE_STATUS_SERVICE_BY_ID_DONE
)
export const updateStatusServiceByIdError = createAction(
  UPDATE_STATUS_SERVICE_BY_ID_ERROR
)

export const updateService = createAction(UPDATE_SERVICE)
export const updateServiceDone = createAction(UPDATE_SERVICE_DONE)
export const updateServiceError = createAction(UPDATE_SERVICE_ERROR)

export const resetServicesData = createAction(RESET_SERVICES_DATA)
export const resetOpenedServiceData = createAction(RESET_OPENED_SERVICE_DATA)
export const resetServiceActions = createAction(RESET_SERVICE_ACTIONS)
