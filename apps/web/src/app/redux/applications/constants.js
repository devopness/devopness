import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'APPLICATIONS'

// Redux Types
export const FETCH_APPLICATIONS = `${duckNamePrefix}/FETCH_APPLICATIONS`
export const FETCH_APPLICATIONS_DONE = `${duckNamePrefix}/FETCH_APPLICATIONS_DONE`
export const FETCH_APPLICATIONS_ERROR = `${duckNamePrefix}/FETCH_APPLICATIONS_ERROR`

export const FETCH_APPLICATION = `${duckNamePrefix}/FETCH_APPLICATION`
export const FETCH_APPLICATION_DONE = `${duckNamePrefix}/FETCH_APPLICATION_DONE`
export const FETCH_APPLICATION_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_ERROR`

export const UPSERT_APPLICATION = `${duckNamePrefix}/UPSERT_APPLICATION`
export const UPSERT_APPLICATION_DONE = `${duckNamePrefix}/UPSERT_APPLICATION_DONE`
export const UPSERT_APPLICATION_ERROR = `${duckNamePrefix}/UPSERT_APPLICATION_ERROR`

export const ADD_APPLICATION = `${duckNamePrefix}/ADD_APPLICATION`
export const ADD_APPLICATION_DONE = `${duckNamePrefix}/ADD_APPLICATION_DONE`
export const ADD_APPLICATION_ERROR = `${duckNamePrefix}/ADD_APPLICATION_ERROR`

export const UPDATE_APPLICATION = `${duckNamePrefix}/UPDATE_APPLICATION`
export const UPDATE_APPLICATION_DONE = `${duckNamePrefix}/UPDATE_APPLICATION_DONE`
export const UPDATE_APPLICATION_ERROR = `${duckNamePrefix}/UPDATE_APPLICATION_ERROR`

export const DELETE_APPLICATION = `${duckNamePrefix}/DELETE_APPLICATION`
export const DELETE_APPLICATION_DONE = `${duckNamePrefix}/DELETE_APPLICATION_DONE`
export const DELETE_APPLICATION_ERROR = `${duckNamePrefix}/DELETE_APPLICATION_ERROR`

export const SELECT_APPLICATION = `${duckNamePrefix}/SELECT_APPLICATION`

export const SET_APPLICATIONS = `${duckNamePrefix}/SET_APPLICATIONS`

export const FETCH_APPLICATION_FRAMEWORKS = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS`
export const FETCH_APPLICATION_FRAMEWORKS_DONE = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS_DONE`
export const FETCH_APPLICATION_FRAMEWORKS_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_FRAMEWORKS_ERROR`

export const RESET_APPLICATIONS = `${duckNamePrefix}/RESET_APPLICATIONS`
export const RESET_APPLICATIONS_ERROR = `${duckNamePrefix}/RESET_APPLICATIONS_ERROR`
export const RESET_OPENED_APPLICATION = `${duckNamePrefix}/RESET_OPENED_APPLICATION`
export const RESET_APPLICATIONS_SUCCESS = `${duckNamePrefix}/RESET_APPLICATIONS_SUCCESS`

// Redux Actions (format: { type, payload })
export const fetchApplications = createAction(FETCH_APPLICATIONS)
export const fetchApplicationsDone = createAction(FETCH_APPLICATIONS_DONE)
export const fetchApplicationsError = createAction(FETCH_APPLICATIONS_ERROR)

export const fetchApplication = createAction(FETCH_APPLICATION)
export const fetchApplicationDone = createAction(FETCH_APPLICATION_DONE)
export const fetchApplicationError = createAction(FETCH_APPLICATION_ERROR)

export const addApplication = createAction(ADD_APPLICATION)
export const addApplicationDone = createAction(ADD_APPLICATION_DONE)
export const addApplicationError = createAction(ADD_APPLICATION_ERROR)

export const updateApplication = createAction(UPDATE_APPLICATION)
export const updateApplicationDone = createAction(UPDATE_APPLICATION_DONE)
export const updateApplicationError = createAction(UPDATE_APPLICATION_ERROR)

export const deleteApplication = createAction(DELETE_APPLICATION)
export const deleteApplicationDone = createAction(DELETE_APPLICATION_DONE)
export const deleteApplicationError = createAction(DELETE_APPLICATION_ERROR)

export const selectApplication = createAction(SELECT_APPLICATION)

export const setApplications = createAction(SET_APPLICATIONS)

export const fetchApplicationFrameworks = createAction(FETCH_APPLICATION_FRAMEWORKS)
export const fetchApplicationFrameworksDone = createAction(FETCH_APPLICATION_FRAMEWORKS_DONE)
export const fetchApplicationFrameworksError = createAction(FETCH_APPLICATION_FRAMEWORKS_ERROR)

export const resetApplications = createAction(RESET_APPLICATIONS)
export const resetApplicationsError = createAction(RESET_APPLICATIONS_ERROR)
export const resetOpenedApplication = createAction(RESET_OPENED_APPLICATION)
export const resetApplicationsSuccess = createAction(RESET_APPLICATIONS_SUCCESS)
