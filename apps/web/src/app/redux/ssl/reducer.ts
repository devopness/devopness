/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkExceptions, SdkModels } from '@devopness/sdk-js'

export interface InitialState {
  ssl: {
    data: SdkModels.SslCertificate[] | null;
    error?: SdkExceptions.ErrorResponseData | null;
    success?: string | object | null;
    loading: boolean;
  },
  openedSSL: {
    data: SdkModels.SslCertificate | null
  }
}

export const initialState: InitialState = {
  ssl: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedSSL: {
    data: null,
  }
}

export interface ActionProps {
  type: string;
  payload?: any;
}

export default (state = initialState, action: ActionProps): InitialState => {
  switch (action.type) {
    case actions.ADD_SSL:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          loading: true
        }
      }
    case actions.ADD_SSL_DONE:
      return {
        ...state,
        ssl: {
          data: action.payload,
          success: 'SSL certificate successfully applied',
          loading: false
        }
      }
    case actions.ADD_SSL_ERROR:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          error: action.payload,
          loading: false
        }
      }
    case actions.DELETE_SSL:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          loading: true
        }
      }
    case actions.DELETE_SSL_DONE:
      return {
        ...state,
        ssl: {
          data: action.payload,
          success: 'SSL certificate successfully deleted',
          loading: false
        }
      }
    case actions.DELETE_SSL_ERROR:
      return {
        ...state,
        ssl: {
          ...state.ssl,
          error: action.payload,
          loading: false
        }
      }
    case actions.RESET_SSL_ERROR:
      return {
        ssl: {
          ...state.ssl,
          error: null,
        },
        openedSSL: {
          ...state.openedSSL
        }
      }
    case actions.RESET_SSL_SUCCESS:
      return {
        ssl: {
          ...state.ssl,
          success: null,
        },
        openedSSL: {
          ...state.openedSSL
        }
      }
    case actions.RESET_SSL_DATA:
      return {
        ssl: {
          data: null,
          error: null,
          success: null,
          loading: true,
        },
        openedSSL: {
          ...state.openedSSL
        }
      }
    default:
      return state
  }
}
