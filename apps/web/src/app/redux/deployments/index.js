import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useDeployments = () => {
  const state = useSelector(state => state.deployments)

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchDeploymentsByProjectId: (projectId, data) => {
      return dispatch(actionCreators.fetchDeploymentsByProjectId({
        params: { projectId, data }
      }))
    },
    fetchDeployment: (deployId) => dispatch(actionCreators.fetchDeployment({
      params: { deployId }
    })),
    fetchDeploymentsByApplicationId: (applicationId) => {
      return dispatch(actionCreators.fetchDeploymentsByApplicationId({
        params: { applicationId }
      }))
    },
    fetchDeploymentStepLog: (deploymentId, deploymentStepOrder) => {
      return dispatch(actionCreators.fetchDeploymentStepLog({
        params: { deploymentId, deploymentStepOrder }
      }))
    },
    addApplicationDeployment: (applicationId, data) => {
      return dispatch(actionCreators.addApplicationDeployment({
        params: { applicationId, data }
      }))
    },
    resetProjectDeployments: () => dispatch(actionCreators.resetProjectDeployments()),
    resetApplicationDeployments: () => dispatch(actionCreators.resetApplicationDeployments()),
    resetApplicationDeploymentsError: () => dispatch(actionCreators.resetApplicationDeploymentsError()),
    resetApplicationDeploymentsDone: () => dispatch(actionCreators.resetApplicationDeploymentsDone()),
    resetOpenedDeployment: () => dispatch(actionCreators.resetOpenedDeployment()),
    resetOpenedDeploymentError: () => dispatch(actionCreators.resetOpenedDeploymentError()),
    resetOpenedDeploymentDone: () => dispatch(actionCreators.resetOpenedDeploymentDone()),
    resetDeploymentStepLog: () => dispatch(actionCreators.resetDeploymentStepLog()),
  }

  return {
    ...state,
    ...actions,
  }
}
