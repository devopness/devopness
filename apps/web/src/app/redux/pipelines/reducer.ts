/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels, SdkExceptions, ApiResponse } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'

export interface InitialState {
  pipelines: {
    data: SdkModels.Script[] | null;
    error: SdkExceptions.ApiError<SdkModels.Script> | null;
    success: ApiResponse<SdkModels.Script> | string | null;
    loading: boolean;
  },
  openedPipeline: {
    data: SdkModels.Script | null
  }
}

export const initialState: InitialState = {
  pipelines: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedPipeline: {
    data: null,
  }
}

const removeScriptOfThePipelines = (scripts: SdkModels.Script[], scriptId: number) => {
  return scripts?.filter(pipeline => {
    return pipeline.id !== scriptId
  })
}

export default (state = initialState, action: CreateActionProps): InitialState => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_PIPELINES:
    case actions.ADD_PIPELINE_APPLICATION:
    case actions.DELETE_SCRIPT:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          loading: true
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.ADD_PIPELINE_APPLICATION_DONE:
      return {
        pipelines: {
          ...state.pipelines,
          loading: false,
          success: 'New application pipeline step added',
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.FETCH_APPLICATION_PIPELINES_DONE:
      return {
        pipelines: {
          ...state.pipelines,
          data: action.payload,
          loading: false
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.DELETE_SCRIPT_DONE:
      const pipelineData = state.pipelines.data
        ? removeScriptOfThePipelines(state.pipelines.data, action.payload?.scriptId)
        : null

      return {
        pipelines: {
          ...state.pipelines,
          loading: false,
          data: pipelineData,
          success: 'Pipeline script successfully deleted',
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.FETCH_APPLICATION_PIPELINES_ERROR:
    case actions.ADD_PIPELINE_APPLICATION_ERROR:
    case actions.DELETE_SCRIPT_ERROR:
      return {
        ...state,
        pipelines: {
          ...state.pipelines,
          error: action.payload,
          loading: false
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.RESET_APPLICATION_PIPELINES_ERROR:
      return {
        pipelines: {
          ...state.pipelines,
          error: null,
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    case actions.RESET_APPLICATION_PIPELINES_SUCCESS:
      return {
        pipelines: {
          ...state.pipelines,
          success: null,
        },
        openedPipeline: {
          ...state.openedPipeline
        }
      }

    default:
      return state
  }
}
