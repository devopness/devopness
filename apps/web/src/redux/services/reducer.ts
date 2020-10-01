/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels, ApiResponse } from '@devopness/sdk-js'
import { CreateActionProps } from '../../app/helpers/redux'

import * as actions from './constants'

export interface InitialState {
  services: {
    data: SdkModels.Service[];
    error: SdkModels.ApiError | null;
    success: ApiResponse<SdkModels.Service> | string | null;
    loading: boolean;
  },
  actions: {
    error: SdkModels.ApiError | null;
    success: string | null;
    loading: boolean;
  },
}

export const initialState: InitialState = {
  services: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
  actions: {
    error: null,
    success: null,
    loading: true,
  }
}

export default (state = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.FETCH_SERVICES_BY_PROJECT_ID:
    case actions.ADD_SERVICES_TO_PROJECT:
      return {
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID_ERROR:
    case actions.ADD_SERVICES_TO_PROJECT_ERROR:
      return {
        services: {
          ...state.services,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID_DONE:
      return {
        services: {
          ...state.services,
          data: action.payload,
          loading: false,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_DONE:
      return {
        ...state,
        services: {
          ...state.services,
          data: [
            action.payload,
            ...state.services.data
          ],
          success: 'Service successfully created',
          loading: false,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID:
    case actions.RESTART_SERVICE_BY_ID:
    case actions.UPDATE_STATUS_SERVICE_BY_ID:
      return {
        ...state,
        actions: {
          ...state.actions,
          loading: true,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID_DONE:
    case actions.RESTART_SERVICE_BY_ID_DONE:
    case actions.UPDATE_STATUS_SERVICE_BY_ID_DONE:
      return {
        ...state,
        actions: {
          ...state.actions,
          success: 'Successful',
          loading: false,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID_ERROR:
    case actions.RESTART_SERVICE_BY_ID_ERROR:
    case actions.UPDATE_STATUS_SERVICE_BY_ID_ERROR:
      return {
        ...state,
        actions: {
          ...state.actions,
          error: action.payload,
          loading: false,
        }
      }

    case actions.RESET_SERVICES_DATA:
      return initialState

    case actions.RESET_SERVICE_ACTIONS:
      return {
        ...state,
        actions: {
          error: null,
          success: null,
          loading: false
        }
      }

    default:
      return state
  }
}
