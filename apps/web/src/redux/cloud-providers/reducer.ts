/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateCloudProvider {
  credentials: GenericDataList<SdkModels.Credential[]>
}

export const initialState: InitialStateCloudProvider = {
  credentials: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateCloudProvider = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.ADD_CREDENTIAL:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          loading: true,
        },
      }
    case actions.ADD_CREDENTIAL_DONE:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          data: action.payload,
          loading: false,
          success: 'Cloud provider credentials successfully added!',
        },
      }
    case actions.ADD_CREDENTIAL_ERROR:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          loading: false,
          error: action.payload,
        },
      }
    case actions.RESET_CREDENTIALS_SUCCESS:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          success: null,
        },
      }
    case actions.RESET_CREDENTIALS_ERROR:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          error: null,
        },
      }
    case actions.RESET_CREDENTIAL_DATA:
      return {
        ...state,
        credentials: initialState.credentials,
      }

    default:
      return state
  }
}
