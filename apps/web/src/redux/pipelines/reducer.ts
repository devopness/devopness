/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels, SdkExceptions, ApiResponse } from '@devopness/sdk-js'

import { CreateActionProps } from '../../app/helpers/redux'
import { GenericData, GenericDataList } from '../type'

export interface InitialStatePipelines {
  pipelines: GenericDataList<SdkModels.Script>;
  openedPipeline: GenericData<SdkModels.Script>;
}

export const initialState: InitialStatePipelines = {
  pipelines: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedPipeline: {
    data: null,
    error: null,
    success: null,
    loading: false,
  }
}

const removeScriptOfThePipelines = (scripts: SdkModels.Script[], scriptId: number) => {
  return scripts?.filter(pipeline => {
    return pipeline.id !== scriptId
  })
}

export default (state: InitialStatePipelines = initialState, action: CreateActionProps): InitialStatePipelines => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_PIPELINES:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          loading: true
        }
      }

    case actions.FETCH_APPLICATION_PIPELINES_DONE:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          data: action.payload,
          loading: false
        }
      }

    case actions.FETCH_APPLICATION_PIPELINES_ERROR:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          error: action.payload,
          loading: false
        }
      }

    case actions.ADD_PIPELINE_APPLICATION:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          loading: true
        },
      }

    case actions.ADD_PIPELINE_APPLICATION_DONE:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          success: 'New application pipeline step added',
          loading: false,
        }
      }

    case actions.ADD_PIPELINE_APPLICATION_ERROR:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          error: action.payload,
          loading: false
        }
      }

    case actions.DELETE_SCRIPT:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          loading: true
        }
      }

    case actions.DELETE_SCRIPT_DONE:
      const pipelineData = state.pipelines.data
        ? removeScriptOfThePipelines(state.pipelines.data, action.payload?.scriptId)
        : null

      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          loading: false,
          data: pipelineData,
          success: 'Pipeline script successfully deleted',
        }
      }

    case actions.DELETE_SCRIPT_ERROR:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          error: action.payload,
          loading: false
        }
      }

    case actions.RESET_APPLICATION_PIPELINES_ERROR:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          error: null,
        }
      }

    case actions.RESET_APPLICATION_PIPELINES_SUCCESS:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          success: null,
        }
      }

    case actions.RESET_APPLICATION_PIPELINES_DATA:
      return {
        ...state,
        pipelines: initialState.pipelines
      }

    case actions.RESET_OPENED_APPLICATION_PIPELINES_ERROR:
      return {
        ...state,
        openedPipeline: {
          ...state.openedPipeline,
          error: null,
        }
      }

    case actions.RESET_OPENED_APPLICATION_PIPELINES_SUCCESS:
      return {
        ...state,
        openedPipeline: {
          ...state.openedPipeline,
          success: null,
        }
      }

    case actions.RESET_OPENED_APPLICATION_PIPELINES_DATA:
      return {
        ...state,
        openedPipeline: initialState.openedPipeline
      }

    default:
      return state
  }
}
