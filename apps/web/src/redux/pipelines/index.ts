import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../app/hooks/notification'

import reducer, { initialState, InitialStatePipelines } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export {
  epics,
  reducer,
  initialState,
}

export const usePipelines = () => {
  const state = useSelector<InitialStateRoot, InitialStatePipelines>(state => state.pipelines)
  const { pipelines } = state

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const applicationId = getParameter('/applications/[0-9]+')

  const dispatch = useDispatch()

  const actions = {
    fetchApplicationPipelines: () => dispatch(actionCreators.fetchApplicationPipelines(applicationId)),
    addPipelineToApplication: (applicationScriptCreate: SdkModels.ScriptCreate) => dispatch(actionCreators.addPipelineToApplication({ applicationId, applicationScriptCreate })),
    deleteScript: (scriptId: number) => dispatch(actionCreators.deleteScript({ scriptId })),
    resetApplicationPipelinesDone: () => dispatch(actionCreators.resetApplicationPipelinesDone()),
    resetApplicationPipelinesError: () => dispatch(actionCreators.resetApplicationPipelinesError()),
    resetApplicationPipelinesData: () => dispatch(actionCreators.resetApplicationPipelinesData()),
    resetOpenedApplicationPipelinesDone: () => dispatch(actionCreators.resetOpenedApplicationPipelinesDone()),
    resetOpenedApplicationPipelinesError: () => dispatch(actionCreators.resetOpenedApplicationPipelinesError()),
    resetOpenedApplicationPipelinesData: () => dispatch(actionCreators.resetOpenedApplicationPipelinesData()),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetApplicationPipelinesDone(), pipelines.error, getTypeError(pipelines.error))
  useNotificationWithEffect(() => actions.resetApplicationPipelinesError(), pipelines.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
