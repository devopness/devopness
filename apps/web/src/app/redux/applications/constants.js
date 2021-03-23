import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'APPLICATIONS'

// Redux Types
export const FETCH_APPLICATIONS = `${duckNamePrefix}/FETCH_APPLICATIONS`
export const FETCH_APPLICATIONS_DONE = `${duckNamePrefix}/FETCH_APPLICATIONS_DONE`
export const FETCH_APPLICATIONS_ERROR = `${duckNamePrefix}/FETCH_APPLICATIONS_ERROR`

export const FETCH_LIST_ENVIRONMENT_APPLICATIONS = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_APPLICATIONS`
export const FETCH_LIST_ENVIRONMENT_APPLICATIONS_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_APPLICATIONS_DONE`
export const FETCH_LIST_ENVIRONMENT_APPLICATIONS_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_APPLICATIONS_ERROR`

export const FETCH_APPLICATION_BY_ID = `${duckNamePrefix}/FETCH_APPLICATION_BY_ID`
export const FETCH_APPLICATION_BY_ID_DONE = `${duckNamePrefix}/FETCH_APPLICATION_BY_ID_DONE`
export const FETCH_APPLICATION_BY_ID_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_BY_ID_ERROR`

export const ADD_APPLICATION = `${duckNamePrefix}/ADD_APPLICATION`
export const ADD_APPLICATION_DONE = `${duckNamePrefix}/ADD_APPLICATION_DONE`
export const ADD_APPLICATION_ERROR = `${duckNamePrefix}/ADD_APPLICATION_ERROR`

export const UPDATE_APPLICATION = `${duckNamePrefix}/UPDATE_APPLICATION`
export const UPDATE_APPLICATION_DONE = `${duckNamePrefix}/UPDATE_APPLICATION_DONE`
export const UPDATE_APPLICATION_ERROR = `${duckNamePrefix}/UPDATE_APPLICATION_ERROR`

export const DELETE_APPLICATION = `${duckNamePrefix}/DELETE_APPLICATION`
export const DELETE_APPLICATION_DONE = `${duckNamePrefix}/DELETE_APPLICATION_DONE`
export const DELETE_APPLICATION_ERROR = `${duckNamePrefix}/DELETE_APPLICATION_ERROR`

export const FETCH_APPLICATION_FRAMEWORKS = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS`
export const FETCH_APPLICATION_FRAMEWORKS_DONE = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS_DONE`
export const FETCH_APPLICATION_FRAMEWORKS_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS_ERROR`

export const RESET_APPLICATIONS_DATA = `${duckNamePrefix}/RESET_APPLICATIONS_DATA`
export const RESET_APPLICATIONS_ERROR = `${duckNamePrefix}/RESET_APPLICATIONS_ERROR`
export const RESET_APPLICATIONS_SUCCESS = `${duckNamePrefix}/RESET_APPLICATIONS_SUCCESS`

export const RESET_OPENED_APPLICATION_DATA = `${duckNamePrefix}/RESET_OPENED_APPLICATION_DATA`
export const RESET_OPENED_APPLICATION_ERROR = `${duckNamePrefix}/RESET_OPENED_APPLICATION_ERROR`
export const RESET_OPENED_APPLICATION_SUCCESS = `${duckNamePrefix}/RESET_OPENED_APPLICATION_SUCCESS`

// Redux Actions (format: { type, payload })
export const fetchApplications = createAction(FETCH_APPLICATIONS)
export const fetchApplicationsDone = createAction(FETCH_APPLICATIONS_DONE)
export const fetchApplicationsError = createAction(FETCH_APPLICATIONS_ERROR)

export const fetchListEnvironmentApplications = createAction(FETCH_LIST_ENVIRONMENT_APPLICATIONS)
export const fetchListEnvironmentApplicationsDone = createAction(FETCH_LIST_ENVIRONMENT_APPLICATIONS_DONE)
export const fetchListEnvironmentApplicationsError = createAction(FETCH_LIST_ENVIRONMENT_APPLICATIONS_ERROR)

export const fetchApplicationById = createAction(FETCH_APPLICATION_BY_ID)
export const fetchApplicationByIdDone = createAction(FETCH_APPLICATION_BY_ID_DONE)
export const fetchApplicationByIdError = createAction(FETCH_APPLICATION_BY_ID_ERROR)

export const addApplication = createAction(ADD_APPLICATION)
export const addApplicationDone = createAction(ADD_APPLICATION_DONE)
export const addApplicationError = createAction(ADD_APPLICATION_ERROR)

export const updateApplication = createAction(UPDATE_APPLICATION)
export const updateApplicationDone = createAction(UPDATE_APPLICATION_DONE)
export const updateApplicationError = createAction(UPDATE_APPLICATION_ERROR)

export const deleteApplication = createAction(DELETE_APPLICATION)
export const deleteApplicationDone = createAction(DELETE_APPLICATION_DONE)
export const deleteApplicationError = createAction(DELETE_APPLICATION_ERROR)

export const fetchApplicationFrameworks = createAction(
  FETCH_APPLICATION_FRAMEWORKS,
)
export const fetchApplicationFrameworksDone = createAction(
  FETCH_APPLICATION_FRAMEWORKS_DONE,
)
export const fetchApplicationFrameworksError = createAction(
  FETCH_APPLICATION_FRAMEWORKS_ERROR,
)

export const resetApplicationsData = createAction(RESET_APPLICATIONS_DATA)
export const resetApplicationsSuccess = createAction(RESET_APPLICATIONS_SUCCESS)
export const resetApplicationsError = createAction(RESET_APPLICATIONS_ERROR)

export const resetOpenedApplicationData = createAction(RESET_OPENED_APPLICATION_DATA)
export const resetOpenedApplicationSuccess = createAction(RESET_OPENED_APPLICATION_SUCCESS)
export const resetOpenedApplicationError = createAction(RESET_OPENED_APPLICATION_ERROR)
