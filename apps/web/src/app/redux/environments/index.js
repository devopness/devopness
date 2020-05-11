import { useSelector, useDispatch } from 'react-redux'
import { useParams } from '@reach/router'

import * as actionCreators from './constants'
import reducer, { initialState } from './reducer'
import epics from './epics'

import { useNotificationWithEffect } from 'app/hooks/notification'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useEnvironments = () => {
  const state = useSelector(state => state.environments)
  const { environments } = state
  const { projectId } = useParams()

  const dispatch = useDispatch()

  const actions = {
    setEnvironments: environments => dispatch(actionCreators.setEnvironments(environments)),
    addEnvironment: data => dispatch(actionCreators.addEnvironment({ data, projectId })),
    updateEnvironment: data => dispatch(actionCreators.updateEnvironment({ data })),
    deleteEnvironmentById: environmentId => dispatch(actionCreators.deleteEnvironmentById(environmentId)),
    resetEnvironmentError: data => dispatch(actionCreators.resetEnvironmentError({ data })),
    resetEnvironmentSuccess: data => dispatch(actionCreators.resetEnvironmentSuccess({ data })),
    resetEnvironmentData: () => dispatch(actionCreators.resetEnvironmentData()),
    fetchEnvironmentsByProjectId: () => dispatch(actionCreators.fetchEnvironmentsByProjectId({ projectId })),
    fetchEnvironmentsById: environmentId => dispatch(actionCreators.fetchEnvironmentsById(environmentId))
  }

  useNotificationWithEffect(() => actions.resetEnvironmentSuccess(), environments.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
