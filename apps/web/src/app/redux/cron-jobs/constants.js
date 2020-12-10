import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'CRON_JOBS'

// Redux Types
export const SET_CRON_JOBS = `${duckNamePrefix}/SET_CRON_JOBS`

export const FETCH_CRON_JOBS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID`
export const FETCH_CRON_JOBS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID_DONE`
export const FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR`

export const FETCH_CRON_JOBS_BY_ID = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID`
export const FETCH_CRON_JOBS_BY_ID_DONE = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID_DONE`
export const FETCH_CRON_JOBS_BY_ID_ERROR = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID_ERROR`

export const ADD_CRON_JOBS = `${duckNamePrefix}/ADD_CRON_JOBS`
export const ADD_CRON_JOBS_DONE = `${duckNamePrefix}/ADD_CRON_JOBS_DONE`
export const ADD_CRON_JOBS_ERROR = `${duckNamePrefix}/ADD_CRON_JOBS_ERROR`

export const DELETE_CRON_JOBS = `${duckNamePrefix}/DELETE_CRON_JOBS`
export const DELETE_CRON_JOBS_DONE = `${duckNamePrefix}/DELETE_CRON_JOBS_DONE`
export const DELETE_CRON_JOBS_ERROR = `${duckNamePrefix}/DELETE_CRON_JOBS_ERROR`

export const RESET_CRON_JOBS_ERROR = `${duckNamePrefix}/RESET_CRON_JOBS_ERROR`
export const RESET_CRON_JOBS_SUCCESS = `${duckNamePrefix}/RESET_CRON_JOBS_SUCCESS`
export const RESET_CRON_JOBS_DATA = `${duckNamePrefix}/RESET_CRON_JOBS_DATA`

// Redux Actions (format: { type, payload })
export const setCronJobs = createAction(SET_CRON_JOBS)

export const fetchCronJobsByProjectId = createAction(FETCH_CRON_JOBS_BY_PROJECT_ID)
export const fetchCronJobsByProjectIdDone = createAction(FETCH_CRON_JOBS_BY_PROJECT_ID_DONE)
export const fetchCronJobsByProjectIdError = createAction(FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR)

export const fetchCronJobsById = createAction(FETCH_CRON_JOBS_BY_ID)
export const fetchCronJobsByIdDone = createAction(FETCH_CRON_JOBS_BY_ID_DONE)
export const fetchCronJobsByIdError = createAction(FETCH_CRON_JOBS_BY_ID_ERROR)

export const addCronJobs = createAction(ADD_CRON_JOBS)
export const addCronJobsDone = createAction(ADD_CRON_JOBS_DONE)
export const addCronJobsError = createAction(ADD_CRON_JOBS_ERROR)

export const deleteCronJobs = createAction(DELETE_CRON_JOBS)
export const deleteCronJobsDone = createAction(DELETE_CRON_JOBS_DONE)
export const deleteCronJobsError = createAction(DELETE_CRON_JOBS_ERROR)

export const resetCronJobsError = createAction(RESET_CRON_JOBS_ERROR)
export const resetCronJobsSuccess = createAction(RESET_CRON_JOBS_SUCCESS)

export const resetCronJobData = createAction(RESET_CRON_JOBS_DATA)
