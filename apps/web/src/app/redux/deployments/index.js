import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useProfile } from 'app/redux/profile'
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
  const { selectedProvider } = useProfile()
  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const { projectDeployments } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addDeployment: data => dispatch(actionCreators.addDeployment({ data, projectId: openedProject.id })),
    fetchDeploymentsByProjectId: data => dispatch(actionCreators.fetchDeploymentsByProjectId({ data, projectId: openedProject.id })),
    fetchDeploymentsByAppId: data => dispatch(actionCreators.fetchDeploymentsByAppId({ data, appId: openedApplication.id })),
    resetDeploymentsError: data => dispatch(actionCreators.resetDeploymentsError({ data })),
    updateCreatingDeployment: data => dispatch(actionCreators.updateCreatingDeployment(data)),
    fetchBranches: repository => dispatch(actionCreators.fetchBranches({ repository, provider: selectedProvider })),
    selectDeployment: deploymentId => dispatch(actionCreators.selectDeployment(deploymentId)),
  }

  useNotificationWithEffect(() => actions.resetDeploymentsError(), projectDeployments.error)

  return {
    ...state,
    ...actions,
  }
}
