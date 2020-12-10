import { useSelector, useDispatch } from 'react-redux'
import { SdkModels, ApiResponse } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../app/hooks/notification'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateEnvironment } from './reducer'
import epics from './epics'


export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useEnvironments = () => {
  const state = useSelector<InitialStateRoot, InitialStateEnvironment>(state => state.environments)
  const { environments, openedEnvironment } = state

  const getParameter = (entryPoint: string) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()

  const actions = {
    addEnvironment: (data: any) => dispatch(actionCreators.addEnvironment({ data, projectId })),
    updateEnvironment: (data: any) => dispatch(actionCreators.updateEnvironment({ data })),
    deleteEnvironmentById: (environmentId: number) => dispatch(actionCreators.deleteEnvironmentById(environmentId)),
    fetchEnvironmentsByProjectId: () => dispatch(actionCreators.fetchEnvironmentsByProjectId({ projectId })),
    fetchEnvironmentsById: (environmentId: number) => dispatch(actionCreators.fetchEnvironmentsById(environmentId)),
    linkServers: (environmentId: number, data: any) => dispatch(actionCreators.linkServers({
      environmentId,
      data,
    })),
    resetEnvironmentsError: () => dispatch(actionCreators.resetEnvironmentsError()),
    resetEnvironmentsSuccess: () => dispatch(actionCreators.resetEnvironmentsSuccess()),
    resetEnvironmentsData: () => dispatch(actionCreators.resetEnvironmentsData()),
    resetEnvironmentError: () => dispatch(actionCreators.resetEnvironmentError()),
    resetEnvironmentSuccess: () => dispatch(actionCreators.resetEnvironmentSuccess()),
    resetEnvironmentData: () => dispatch(actionCreators.resetEnvironmentData()),
  }

  const getTypeError = (error: ApiResponse<SdkModels.ApiError> | null) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetEnvironmentsError(), environments.error, getTypeError(environments.error))
  useNotificationWithEffect(() => actions.resetEnvironmentsSuccess(), environments.success, 'success')

  useNotificationWithEffect(() => actions.resetEnvironmentError(), openedEnvironment.error, getTypeError(openedEnvironment.error))
  useNotificationWithEffect(() => actions.resetEnvironmentSuccess(), openedEnvironment.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
