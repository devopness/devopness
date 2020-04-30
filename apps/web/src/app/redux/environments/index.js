import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'
import reducer, { initialState } from './reducer'
import epics from './epics'

import { useNotificationWithEffect } from 'app/hooks/notification'
import { useProjects } from 'app/redux/projects'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useEnvironments = () => {
  const state = useSelector(state => state.environments)
  const { environments } = state
  const { openedProject } = useProjects()

  const dispatch = useDispatch()

  const actions = {
    setEnvironments: environments => dispatch(actionCreators.setEnvironments(environments)),
    addEnvironment: data => dispatch(actionCreators.addEnvironment({ data, projectId: openedProject.id })),
    deleteEnvironment: environmentId => dispatch(actionCreators.deleteEnvironment(environmentId)),
    resetEnvironmentError: data => dispatch(actionCreators.resetEnvironmentError({ data })),
    resetEnvironmentSuccess: data => dispatch(actionCreators.resetEnvironmentSuccess({ data })),
    fetchEnvironmentsByProjectId: () => dispatch(actionCreators.fetchEnvironmentsByProjectId(openedProject.id))
  }

  useNotificationWithEffect(() => actions.resetEnvironmentSuccess(), environments.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
