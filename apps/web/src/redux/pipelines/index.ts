import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../hooks/notification'

import reducer, { initialState, InitialStatePipelines } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export { epics, reducer, initialState }

export const usePipelines = () => {
  const state = useSelector<InitialStateRoot, InitialStatePipelines>(
    (state) => state.pipelines
  )
  const dispatch = useDispatch()

  const actions = {
    fetchApplicationPipelines: (applicationId: number) => {
      return dispatch(
        actionCreators.fetchApplicationPipelines({
          params: { applicationId },
        })
      )
    },
    fetchPipelines: (resourceType: string, resourceId: number) => {
      return dispatch(
        actionCreators.fetchPipelines({
          params: { resourceType, resourceId },
        })
      )
    },
    addPipelineToApplication: (
      applicationId: number,
      applicationScriptCreate: SdkModels.ScriptCreate
    ) => {
      return dispatch(
        actionCreators.addPipelineToApplication({
          params: { applicationId, applicationScriptCreate },
        })
      )
    },
    deletePipeline: (scriptId: number) => {
      return dispatch(
        actionCreators.deletePipeline({
          params: { scriptId },
        })
      )
    },
    resetApplicationPipelinesDone: () => {
      return dispatch(actionCreators.resetApplicationPipelinesDone())
    },
    resetApplicationPipelinesError: () => {
      return dispatch(actionCreators.resetApplicationPipelinesError())
    },
    resetApplicationPipelinesData: () => {
      return dispatch(actionCreators.resetApplicationPipelinesData())
    },
    resetOpenedApplicationPipelinesDone: () => {
      return dispatch(actionCreators.resetOpenedApplicationPipelinesDone())
    },
    resetOpenedApplicationPipelinesError: () => {
      return dispatch(actionCreators.resetOpenedApplicationPipelinesError())
    },
    resetOpenedApplicationPipelinesData: () => {
      return dispatch(actionCreators.resetOpenedApplicationPipelinesData())
    },
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    actions.resetApplicationPipelinesDone,
    state.pipelines.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetApplicationPipelinesError,
    state.pipelines.error,
    getTypeError(state.pipelines.error)
  )

  return {
    ...state,
    ...actions,
  }
}
