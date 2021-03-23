import { createAction } from '../../../helpers/redux'

export const PENDING_STATUS = 'pending'
export const SUCCESS_STATUS = 'success'
export const ERROR_STATUS = 'error'

const duckNamePrefix = 'DEPLOYMENTS'

// Redux Types
export const FETCH_DEPLOYMENTS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_PROJECT_ID`
export const FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE`
export const FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR`

export const FETCH_DEPLOYMENTS_BY_APP_ID = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_APP_ID`
export const FETCH_DEPLOYMENTS_BY_APP_ID_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_APP_ID_DONE`
export const FETCH_DEPLOYMENTS_BY_APP_ID_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENTS_BY_APP_ID_ERROR`

export const FETCH_DEPLOYMENT = `${duckNamePrefix}/FETCH_DEPLOYMENT`
export const FETCH_DEPLOYMENT_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENT_DONE`
export const FETCH_DEPLOYMENT_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENT_ERROR`

export const FETCH_DEPLOYMENT_STEP_LOG = `${duckNamePrefix}/FETCH_DEPLOYMENT_STEP_LOG`
export const FETCH_DEPLOYMENT_STEP_LOG_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENT_STEP_LOG_DONE`
export const FETCH_DEPLOYMENT_STEP_LOG_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENT_STEP_LOG_ERROR`

export const ADD_DEPLOYMENTS = `${duckNamePrefix}/ADD_DEPLOYMENTS`
export const ADD_DEPLOYMENTS_DONE = `${duckNamePrefix}/ADD_DEPLOYMENTS_DONE`
export const ADD_DEPLOYMENTS_ERROR = `${duckNamePrefix}/ADD_DEPLOYMENTS_ERROR`

export const RESET_PROJECT_DEPLOYMENTS = `${duckNamePrefix}/RESET_PROJECT_DEPLOYMENTS`

export const RESET_APPLICATION_DEPLOYMENTS = `${duckNamePrefix}/RESET_APPLICATION_DEPLOYMENTS`
export const RESET_APPLICATION_DEPLOYMENTS_ERROR = `${duckNamePrefix}/RESET_APPLICATION_DEPLOYMENTS_ERROR`
export const RESET_APPLICATION_DEPLOYMENTS_DONE = `${duckNamePrefix}/RESET_APPLICATION_DEPLOYMENTS_DONE`

export const RESET_OPENED_DEPLOYMENT = `${duckNamePrefix}/RESET_OPENED_DEPLOYMENT`
export const RESET_OPENED_DEPLOYMENT_ERROR = `${duckNamePrefix}/RESET_OPENED_DEPLOYMENT_ERROR`
export const RESET_OPENED_DEPLOYMENT_DONE = `${duckNamePrefix}/RESET_OPENED_DEPLOYMENT_DONE`
export const RESET_DEPLOYMENT_STEP_LOG = `${duckNamePrefix}/RESET_DEPLOYMENT_STEP_LOG`

// Redux Actions (format: { type, payload })
export const fetchDeploymentsByProjectId = createAction(
  FETCH_DEPLOYMENTS_BY_PROJECT_ID,
)
export const fetchDeploymentsByProjectIdDone = createAction(
  FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE,
)
export const fetchDeploymentsByProjectIdError = createAction(
  FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR,
)

export const fetchDeploymentsByApplicationId = createAction(
  FETCH_DEPLOYMENTS_BY_APP_ID,
)
export const fetchDeploymentsByApplicationIdDone = createAction(
  FETCH_DEPLOYMENTS_BY_APP_ID_DONE,
)
export const fetchDeploymentsByApplicationIdError = createAction(
  FETCH_DEPLOYMENTS_BY_APP_ID_ERROR,
)

export const fetchDeployment = createAction(FETCH_DEPLOYMENT)
export const fetchDeploymentDone = createAction(FETCH_DEPLOYMENT_DONE)
export const fetchDeploymentError = createAction(FETCH_DEPLOYMENT_ERROR)

export const fetchDeploymentStepLog = createAction(FETCH_DEPLOYMENT_STEP_LOG)
export const fetchDeploymentStepLogDone = createAction(
  FETCH_DEPLOYMENT_STEP_LOG_DONE,
)
export const fetchDeploymentStepLogError = createAction(
  FETCH_DEPLOYMENT_STEP_LOG_ERROR,
)

export const addApplicationDeployment = createAction(ADD_DEPLOYMENTS)
export const addApplicationDeploymentDone = createAction(ADD_DEPLOYMENTS_DONE)
export const addApplicationDeploymentError = createAction(ADD_DEPLOYMENTS_ERROR)

export const resetProjectDeployments = createAction(RESET_PROJECT_DEPLOYMENTS)

export const resetApplicationDeployments = createAction(
  RESET_APPLICATION_DEPLOYMENTS,
)
export const resetApplicationDeploymentsError = createAction(
  RESET_APPLICATION_DEPLOYMENTS_ERROR,
)
export const resetApplicationDeploymentsDone = createAction(
  RESET_APPLICATION_DEPLOYMENTS_DONE,
)

export const resetOpenedDeployment = createAction(RESET_OPENED_DEPLOYMENT)
export const resetOpenedDeploymentError = createAction(
  RESET_OPENED_DEPLOYMENT_ERROR,
)
export const resetOpenedDeploymentDone = createAction(
  RESET_OPENED_DEPLOYMENT_DONE,
)
export const resetDeploymentStepLog = createAction(RESET_DEPLOYMENT_STEP_LOG)
