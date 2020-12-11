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

    resetProjectDeployments: data => dispatch(actionCreators.resetProjectDeployments(data)),

    addApplicationDeployment: (data, appId) => dispatch(actionCreators.addApplicationDeployment({ data, appId: appId })),

    fetchDeploymentsByApplicationId: () => dispatch(actionCreators.fetchDeploymentsByApplicationId({ applicationId })),

    resetDeploymentsError: data => dispatch(actionCreators.resetDeploymentsError({ data })),
    resetDeploymentsSuccess: data => dispatch(actionCreators.resetDeploymentsSuccess({ data })),
    resetApplicationDeploymentsData: data => dispatch(actionCreators.resetApplicationDeploymentsData(data)),

    fetchDeployment: deployId => dispatch(actionCreators.fetchDeployment({ deployId })),
    resetOpenedDeploymentData: () => dispatch(actionCreators.resetOpenedDeploymentData()),
    fetchDeploymentStepLog: (deploymentId, deploymentStepOrder) => dispatch(actionCreators.fetchDeploymentStepLog({ deploymentId, deploymentStepOrder })),
  }

  return {
    ...state,
    ...actions,
  }
}
