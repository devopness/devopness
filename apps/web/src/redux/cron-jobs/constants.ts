import { CreateActionProps, createAction } from '../../helpers/redux'

const duckNamePrefix = 'CRON_JOBS'

export const FETCH_CRON_JOBS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID`
export const FETCH_CRON_JOBS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID_DONE`
export const FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR`

export const FETCH_LIST_ENVIRONMENT_CRON_JOBS = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_CRON_JOBS`
export const FETCH_LIST_ENVIRONMENT_CRON_JOBS_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_CRON_JOBS_DONE`
export const FETCH_LIST_ENVIRONMENT_CRON_JOBS_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_CRON_JOBS_ERROR`

export const FETCH_CRON_JOBS_BY_ID = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID`
export const FETCH_CRON_JOBS_BY_ID_DONE = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID_DONE`
export const FETCH_CRON_JOBS_BY_ID_ERROR = `${duckNamePrefix}/FETCH_CRON_JOBS_BY_ID_ERROR`

export const ADD_CRON_JOBS = `${duckNamePrefix}/ADD_CRON_JOBS`
export const ADD_CRON_JOBS_DONE = `${duckNamePrefix}/ADD_CRON_JOBS_DONE`
export const ADD_CRON_JOBS_ERROR = `${duckNamePrefix}/ADD_CRON_JOBS_ERROR`

export const UPDATE_CRON_JOB = `${duckNamePrefix}/UPDATE_CRON_JOB`
export const UPDATE_CRON_JOB_DONE = `${duckNamePrefix}/UPDATE_CRON_JOB_DONE`
export const UPDATE_CRON_JOB_ERROR = `${duckNamePrefix}/UPDATE_CRON_JOB_ERROR`

export const DELETE_CRON_JOBS = `${duckNamePrefix}/DELETE_CRON_JOBS`
export const DELETE_CRON_JOBS_DONE = `${duckNamePrefix}/DELETE_CRON_JOBS_DONE`
export const DELETE_CRON_JOBS_ERROR = `${duckNamePrefix}/DELETE_CRON_JOBS_ERROR`

export const RESET_CRON_JOBS_ERROR = `${duckNamePrefix}/RESET_CRON_JOBS_ERROR`
export const RESET_CRON_JOBS_SUCCESS = `${duckNamePrefix}/RESET_CRON_JOBS_SUCCESS`
export const RESET_CRON_JOBS_DATA = `${duckNamePrefix}/RESET_CRON_JOBS_DATA`

export const RESET_OPENED_CRON_JOB_ERROR = `${duckNamePrefix}/RESET_OPENED_CRON_JOB_ERROR`
export const RESET_OPENED_CRON_JOB_SUCCESS = `${duckNamePrefix}/RESET_OPENED_CRON_JOB_SUCCESS`
export const RESET_OPENED_CRON_JOB_DATA = `${duckNamePrefix}/RESET_OPENED_CRON_JOB_DATA`

export const fetchCronJobsByProjectId = createAction(
  FETCH_CRON_JOBS_BY_PROJECT_ID,
)
export const fetchCronJobsByProjectIdDone = createAction(
  FETCH_CRON_JOBS_BY_PROJECT_ID_DONE,
)
export const fetchCronJobsByProjectIdError = createAction(
  FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR,
)

export const fetchListEnvironmentCronJobs = createAction(
  FETCH_LIST_ENVIRONMENT_CRON_JOBS,
)
export const fetchListEnvironmentCronJobsDone = createAction(
  FETCH_LIST_ENVIRONMENT_CRON_JOBS_DONE,
)
export const fetchListEnvironmentCronJobsError = createAction(
  FETCH_LIST_ENVIRONMENT_CRON_JOBS_ERROR,
)

export const fetchCronJobsById = createAction(FETCH_CRON_JOBS_BY_ID)
export const fetchCronJobsByIdDone = createAction(FETCH_CRON_JOBS_BY_ID_DONE)
export const fetchCronJobsByIdError = createAction(FETCH_CRON_JOBS_BY_ID_ERROR)

export const addCronJobs = createAction(ADD_CRON_JOBS)
export const addCronJobsDone = createAction(ADD_CRON_JOBS_DONE)
export const addCronJobsError = createAction(ADD_CRON_JOBS_ERROR)

export const updateCronJob = createAction(UPDATE_CRON_JOB)
export const updateCronJobDone = createAction(UPDATE_CRON_JOB_DONE)
export const updateCronJobError = createAction(UPDATE_CRON_JOB_ERROR)

export const deleteCronJobs = createAction(DELETE_CRON_JOBS)
export const deleteCronJobsDone = createAction(DELETE_CRON_JOBS_DONE)
export const deleteCronJobsError = createAction(DELETE_CRON_JOBS_ERROR)

export const resetCronJobData = createAction(RESET_CRON_JOBS_DATA)
export const resetCronJobsError = createAction(RESET_CRON_JOBS_ERROR)
export const resetCronJobsSuccess = createAction(RESET_CRON_JOBS_SUCCESS)

export const resetOpenedCronJobData = createAction(RESET_OPENED_CRON_JOB_DATA)
export const resetOpenedCronJobsError = createAction(RESET_OPENED_CRON_JOB_ERROR)
export const resetOpenedCronJobsSuccess = createAction(RESET_OPENED_CRON_JOB_SUCCESS)

export type Actions = CreateActionProps
