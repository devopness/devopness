/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'
import { GenericData } from '../type'
import * as actions from './constants'

export interface InitialStateLog {
  openedActionLog: GenericData<SdkModels.Log>
  openedActionStepLog: GenericData<SdkModels.Log>
}

export const initialState: InitialStateLog = {
  openedActionLog: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedActionStepLog: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateLog = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_ACTION_LOG:
      return {
        ...state,
        openedActionLog: {
          ...state.openedActionLog,
          loading: true,
        },
      }

    case actions.FETCH_ACTION_LOG_DONE:
      return {
        ...state,
        openedActionLog: {
          ...state.openedActionLog,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_ACTION_LOG_ERROR:
      return {
        ...state,
        openedActionLog: {
          ...state.openedActionLog,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_OPENED_ACTION_LOG:
      return {
        ...state,
        openedActionLog: initialState.openedActionLog,
      }

    case actions.FETCH_ACTION_STEP_LOG:
      return {
        ...state,
        openedActionStepLog: {
          ...state.openedActionStepLog,
          loading: true,
        },
      }

    case actions.FETCH_ACTION_STEP_LOG_DONE:
      return {
        ...state,
        openedActionStepLog: {
          ...state.openedActionStepLog,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_ACTION_STEP_LOG_ERROR:
      return {
        ...state,
        openedActionStepLog: {
          ...state.openedActionStepLog,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_OPENED_ACTION_STEP_LOG:
      return {
        ...state,
        openedActionStepLog: initialState.openedActionStepLog,
      }

    default:
      return state
  }
}
