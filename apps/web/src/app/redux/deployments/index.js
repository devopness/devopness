import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useNotificationWithEffect } from 'app/hooks/notification'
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
  const state = useSelector(state => state.deployments) // select duck from store
  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const { projectDeployments } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addDeployment: (data, appId) => dispatch(actionCreators.addDeployment({ data, appId: appId })),
    fetchDeploymentsByProjectId: data => dispatch(actionCreators.fetchDeploymentsByProjectId({ data, projectId: openedProject.id })),
    fetchDeploymentsByAppId: data => dispatch(actionCreators.fetchDeploymentsByAppId({ data, appId: openedApplication.id })),
    fetchDeployment: data => dispatch(actionCreators.fetchDeployment(data)),
    resetDeploymentsError: data => dispatch(actionCreators.resetDeploymentsError({ data })),
    resetDeploymentsSuccess: data => dispatch(actionCreators.resetDeploymentsSuccess({ data })),
    updateCreatingDeployment: data => dispatch(actionCreators.updateCreatingDeployment(data)),
    resetAppDeployments: data => dispatch(actionCreators.resetAppDeployments(data)),
    resetOpenedDeployment: () => dispatch(actionCreators.resetOpenedDeployment()),
    resetProjectDeployments: data => dispatch(actionCreators.resetProjectDeployments(data)),
    selectDeployment: deploymentId => dispatch(actionCreators.selectDeployment(deploymentId)),
    fetchDeploymentStepLog: (deploymentId, deploymentStepId) => dispatch(actionCreators.fetchDeploymentStepLog({ deploymentId, deploymentStepId })),
  }

  useNotificationWithEffect(() => actions.resetDeploymentsError(), projectDeployments.error)

  return {
    ...state,
    ...actions,
  }
}
