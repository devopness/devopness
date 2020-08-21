import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../hooks/notification'

import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const usePipelines = () => {
  const state = useSelector<InitialState, any>(state => state.pipelines)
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
    addPipelineToApplication: (applicationScriptCreate: SdkModels.ApplicationScriptCreate) => dispatch(actionCreators.addPipelineToApplication({ applicationId, applicationScriptCreate })),
    resetApplicationPipelinesDone: () => dispatch(actionCreators.resetApplicationPipelinesDone()),
    resetApplicationPipelinesError: () => dispatch(actionCreators.resetApplicationPipelinesError()),
    deleteScript: (scriptId: number) => dispatch(actionCreators.deleteScript({ scriptId }))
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
