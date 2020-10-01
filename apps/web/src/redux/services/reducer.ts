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
    case actions.ADD_SERVICES_TO_PROJECT:
      return {
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_ERROR:
      return {
        services: {
          ...state.services,
          error: action.payload,
          loading: false,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_DONE:
      return {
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

    case actions.RESET_SERVICES_DATA:
      return initialState

    default:
      return state
  }
}
