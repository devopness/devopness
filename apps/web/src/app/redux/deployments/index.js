import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'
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
  const { deployments } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addDeployments: data => dispatch(actionCreators.addDeployments({ data, projectId: openedProject.id })),
    fetchDeployments: data => dispatch(actionCreators.fetchDeployments({ data, projectId: openedProject.id })),
    resetDeploymentsError: data => dispatch(actionCreators.resetDeploymentsError({ data })),
    updateDeployment: (index, data) => dispatch(actionCreators.updateDeployment({ index, data })),
    updateCreatingDeployment: data => dispatch(actionCreators.updateCreatingDeployment(data)),
    fetchBranches: repository => dispatch(actionCreators.fetchBranches({ repository, provider: selectedProvider })),
  }

  useNotificationWithEffect(() => actions.resetDeploymentsError(), deployments.error)

  return {
    ...state,
    ...actions,
  }
}
