import { createAction } from 'app/helpers/redux'

export const PENDING_STATUS = 'pending'
export const SUCCESS_STATUS = 'success'
export const ERROR_STATUS = 'error'

const duckNamePrefix = 'DEPLOYMENTS'

// Redux Types
export const FETCH_DEPLOYMENTS = `${duckNamePrefix}/FETCH_DEPLOYMENTS`
export const FETCH_DEPLOYMENTS_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENTS_DONE`
export const FETCH_DEPLOYMENTS_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENTS_ERROR`

export const ADD_DEPLOYMENTS = `${duckNamePrefix}/ADD_DEPLOYMENTS`
export const ADD_DEPLOYMENTS_DONE = `${duckNamePrefix}/ADD_DEPLOYMENTS_DONE`
export const ADD_DEPLOYMENTS_ERROR = `${duckNamePrefix}/ADD_DEPLOYMENTS_ERROR`

export const FETCH_BRANCHES = `${duckNamePrefix}/FETCH_BRANCHES`
export const FETCH_BRANCHES_DONE = `${duckNamePrefix}/FETCH_BRANCHES_DONE`
export const FETCH_BRANCHES_ERROR = `${duckNamePrefix}/FETCH_BRANCHES_ERROR`

export const UPDATE_CREATING_DEPLOYMENT = `${duckNamePrefix}/UPDATE_CREATING_DEPLOYMENT`

export const RESET_DEPLOYMENTS_ERROR = `${duckNamePrefix}/RESET_DEPLOYMENTS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchDeployments = createAction(FETCH_DEPLOYMENTS)
export const fetchDeploymentsDone = createAction(FETCH_DEPLOYMENTS_DONE)
export const fetchDeploymentsError = createAction(FETCH_DEPLOYMENTS_ERROR)

export const addDeployments = createAction(ADD_DEPLOYMENTS)
export const addDeploymentsDone = createAction(ADD_DEPLOYMENTS_DONE)
export const addDeploymentsError = createAction(ADD_DEPLOYMENTS_ERROR)

export const fetchBranches = createAction(FETCH_BRANCHES)
export const fetchBranchesDone = createAction(FETCH_BRANCHES_DONE)
export const fetchBranchesError = createAction(FETCH_BRANCHES_ERROR)

export const updateCreatingDeployment = createAction(UPDATE_CREATING_DEPLOYMENT)

export const resetDeploymentsError = createAction(RESET_DEPLOYMENTS_ERROR)
