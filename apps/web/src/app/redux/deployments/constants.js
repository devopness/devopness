import { createAction } from 'app/helpers/redux'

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

export const ADD_DEPLOYMENTS = `${duckNamePrefix}/ADD_DEPLOYMENTS`
export const ADD_DEPLOYMENTS_DONE = `${duckNamePrefix}/ADD_DEPLOYMENTS_DONE`
export const ADD_DEPLOYMENTS_ERROR = `${duckNamePrefix}/ADD_DEPLOYMENTS_ERROR`

export const SELECT_DEPLOYMENT = `${duckNamePrefix}/SELECT_SELECT_DEPLOYMENT`

export const FETCH_BRANCHES = `${duckNamePrefix}/FETCH_BRANCHES`
export const FETCH_BRANCHES_DONE = `${duckNamePrefix}/FETCH_BRANCHES_DONE`
export const FETCH_BRANCHES_ERROR = `${duckNamePrefix}/FETCH_BRANCHES_ERROR`

export const UPDATE_CREATING_DEPLOYMENT = `${duckNamePrefix}/UPDATE_CREATING_DEPLOYMENT`

export const RESET_DEPLOYMENTS_ERROR = `${duckNamePrefix}/RESET_DEPLOYMENTS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchDeploymentsByProjectId = createAction(FETCH_DEPLOYMENTS_BY_PROJECT_ID)
export const fetchDeploymentsByProjectIdDone = createAction(FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE)
export const fetchDeploymentsByProjectIdError = createAction(FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR)

export const fetchDeploymentsByAppId = createAction(FETCH_DEPLOYMENTS_BY_APP_ID)
export const fetchDeploymentsByAppIdDone = createAction(FETCH_DEPLOYMENTS_BY_APP_ID_DONE)
export const fetchDeploymentsByAppIdError = createAction(FETCH_DEPLOYMENTS_BY_APP_ID_ERROR)

export const addDeployment = createAction(ADD_DEPLOYMENTS)
export const addDeploymentDone = createAction(ADD_DEPLOYMENTS_DONE)
export const addDeploymentError = createAction(ADD_DEPLOYMENTS_ERROR)

export const selectDeployment = createAction(SELECT_DEPLOYMENT)

export const fetchBranches = createAction(FETCH_BRANCHES)
export const fetchBranchesDone = createAction(FETCH_BRANCHES_DONE)
export const fetchBranchesError = createAction(FETCH_BRANCHES_ERROR)

export const updateCreatingDeployment = createAction(UPDATE_CREATING_DEPLOYMENT)

export const resetDeploymentsError = createAction(RESET_DEPLOYMENTS_ERROR)
