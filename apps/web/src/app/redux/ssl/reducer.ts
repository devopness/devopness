/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'
import { GenericData, GenericDataList } from 'src/redux/type'
import { CreateActionProps } from 'src/helpers/redux'

export interface InitialState {
  ssl: GenericDataList<SdkModels.SslCertificate[]>
  openedSSL: GenericData<SdkModels.SslCertificate>
}

export const initialState: InitialState = {
  ssl: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedSSL: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state = initialState,
  action: CreateActionProps
): InitialState => {
  switch (action.type) {
    case actions.ADD_SSL:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          loading: true,
        },
      }

    case actions.ADD_SSL_DONE:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          actionId: action.payload.actionId,
          data: action.payload.data,
          success: 'Applying SSL certificate, please wait.',
          loading: false,
        },
      }

    case actions.ADD_SSL_ERROR:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_SSL:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          loading: true,
        },
      }

    case actions.DELETE_SSL_DONE:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          actionId: action.payload.actionId,
          success: 'Removing SSL certificate, please wait.',
          loading: false,
        },
      }

    case actions.DELETE_SSL_ERROR:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_SSL_ERROR:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          error: null,
        },
      }

    case actions.RESET_SSL_SUCCESS:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          success: null,
        },
      }

    case actions.RESET_SSL_DATA:
      return {
        ...state,
        ssl: initialState.ssl,
      }

    default:
      return state
  }
}
