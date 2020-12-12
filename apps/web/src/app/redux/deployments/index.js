import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'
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

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const applicationId = getParameter('/applications/[0-9]+')

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchDeploymentsByProjectId: data => dispatch(actionCreators.fetchDeploymentsByProjectId({ data, projectId: openedProject.data?.id })),
    fetchDeployment: deployId => dispatch(actionCreators.fetchDeployment({ deployId })),
    fetchDeploymentsByApplicationId: () => dispatch(actionCreators.fetchDeploymentsByApplicationId({ applicationId })),
    fetchDeploymentStepLog: (deploymentId, deploymentStepOrder) => dispatch(actionCreators.fetchDeploymentStepLog({ deploymentId, deploymentStepOrder })),
    addApplicationDeployment: (data) => dispatch(actionCreators.addApplicationDeployment({
      data,
      applicationId
    })),
    resetProjectDeployments: () => dispatch(actionCreators.resetProjectDeployments()),
    resetApplicationDeploymentsData: () => dispatch(actionCreators.resetApplicationDeploymentsData()),
    resetApplicationDeploymentsError: () => dispatch(actionCreators.resetApplicationDeploymentsError()),
    resetApplicationDeploymentsDone: () => dispatch(actionCreators.resetApplicationDeploymentsDone()),
    resetOpenedDeploymentDataData: () => dispatch(actionCreators.resetOpenedDeploymentDataData()),
    resetOpenedDeploymentDataError: () => dispatch(actionCreators.resetOpenedDeploymentDataError()),
    resetOpenedDeploymentDataDone: () => dispatch(actionCreators.resetOpenedDeploymentDataDone())
  }

  return {
    ...state,
    ...actions,
  }
}
