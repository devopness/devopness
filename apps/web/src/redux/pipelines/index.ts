import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../hooks/notification'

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
  const dispatch = useDispatch()

  const actions = {
    fetchApplicationPipelines: (applicationId: number) => {
      return dispatch(actionCreators.fetchApplicationPipelines({
        params: { applicationId }
      }))
    },
    addPipelineToApplication: (applicationId: number, applicationScriptCreate: SdkModels.ScriptCreate) => {
      return dispatch(actionCreators.addPipelineToApplication({
        params: { applicationId, applicationScriptCreate }
      }))
    },
    deletePipeline: (scriptId: number) => dispatch(actionCreators.deletePipeline({
      params: { scriptId }
    })),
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

  useNotificationWithEffect(actions.resetApplicationPipelinesError, state.pipelines.success, 'success')
  useNotificationWithEffect(actions.resetApplicationPipelinesDone, state.pipelines.error, getTypeError(state.pipelines.error))

  return {
    ...state,
    ...actions,
  }
}
