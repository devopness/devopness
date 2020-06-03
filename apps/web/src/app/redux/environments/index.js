import { useSelector, useDispatch } from 'react-redux'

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

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()

  const actions = {
    setEnvironments: environments => dispatch(actionCreators.setEnvironments(environments)),
    addEnvironment: environment => dispatch(actionCreators.addEnvironment({ environment, projectId })),
    updateEnvironment: environment => dispatch(actionCreators.updateEnvironment({ environment })),
    deleteEnvironmentById: environmentId => dispatch(actionCreators.deleteEnvironmentById(environmentId)),
    resetEnvironmentError: () => dispatch(actionCreators.resetEnvironmentError()),
    resetEnvironmentSuccess: data => dispatch(actionCreators.resetEnvironmentSuccess({ data })),
    resetEnvironmentData: () => dispatch(actionCreators.resetEnvironmentData()),
    fetchEnvironmentsByProjectId: () => dispatch(actionCreators.fetchEnvironmentsByProjectId({ projectId })),
    fetchEnvironmentsById: environmentId => dispatch(actionCreators.fetchEnvironmentsById(environmentId)),
    linkServers: (environmentId, data) => dispatch(actionCreators.linkServers({ data, environmentId })),
  }

  const getTypeError = (error) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetEnvironmentError(), environments.error, getTypeError(environments.error))
  useNotificationWithEffect(() => actions.resetEnvironmentSuccess(), environments.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
