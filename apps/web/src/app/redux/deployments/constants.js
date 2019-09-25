import sample from 'lodash/sample'
import { createAction } from 'app/helpers/redux'

const RUNNING_STATUS = 'running'
const SUCCESS_STATUS = 'success'
const ERROR_STATUS = 'error'

const genRandDate = () =>
  (new Date(+(new Date()) - Math.floor(Math.random() * 10000000000))).toString()

const genRandStatus = () =>
  sample([RUNNING_STATUS, SUCCESS_STATUS, ERROR_STATUS], 1)

export const FAKE_DATA = [
  // { id: 3, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'running', highlight: true },
  { id: 1, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 2, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'error' },
  { id: 4, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 5, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 6, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
  { id: 7, execution: genRandDate(), time: genRandDate(), commit: '#123 - FEA: add deployment', status: 'success' },
]

let lastId = 0
export const generateNewEntry = ({ payload }) => {
  const status = genRandStatus()
  const highlight = status === RUNNING_STATUS
  const commit = payload.data

  lastId += 1

  return {
    id: lastId,
    execution: genRandDate(),
    time: genRandDate(),
    commit,
    status,
    highlight,
  }
}

const duckNamePrefix = 'DEPLOYMENTS'

// Redux Types
export const FETCH_DEPLOYMENTS = `${duckNamePrefix}/FETCH_DEPLOYMENTS`
export const FETCH_DEPLOYMENTS_DONE = `${duckNamePrefix}/FETCH_DEPLOYMENTS_DONE`
export const FETCH_DEPLOYMENTS_ERROR = `${duckNamePrefix}/FETCH_DEPLOYMENTS_ERROR`

export const ADD_DEPLOYMENTS = `${duckNamePrefix}/ADD_DEPLOYMENTS`
export const ADD_DEPLOYMENTS_DONE = `${duckNamePrefix}/ADD_DEPLOYMENTS_DONE`
export const ADD_DEPLOYMENTS_ERROR = `${duckNamePrefix}/ADD_DEPLOYMENTS_ERROR`

export const RESET_DEPLOYMENTS_ERROR = `${duckNamePrefix}/RESET_DEPLOYMENTS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchDeployments = createAction(FETCH_DEPLOYMENTS)
export const fetchDeploymentsDone = createAction(FETCH_DEPLOYMENTS_DONE)
export const fetchDeploymentsError = createAction(FETCH_DEPLOYMENTS_ERROR)

export const addDeployments = createAction(ADD_DEPLOYMENTS)
export const addDeploymentsDone = createAction(ADD_DEPLOYMENTS_DONE)
export const addDeploymentsError = createAction(ADD_DEPLOYMENTS_ERROR)

export const resetDeploymentsError = createAction(RESET_DEPLOYMENTS_ERROR)
