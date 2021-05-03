/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateCloudProvider {
  credentials: GenericDataList<SdkModels.Credential>
  openedCredential: GenericData<SdkModels.Credential>
}

export const initialState: InitialStateCloudProvider = {
  credentials: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedCredential: {
    data: null,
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
        openedCredential: {
          ...state.openedCredential,
          loading: true,
        },
      }

    case actions.ADD_CREDENTIAL_DONE:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          data: action.payload,
          loading: false,
          success: 'Cloud provider credentials successfully added!',
        },
      }

    case actions.ADD_CREDENTIAL_ERROR:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_CREDENTIALS:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          page: action.payload.params.paginator.page,
          perPage: action.payload.params.paginator.perPage,
          loading: true,
        },
      }

    case actions.FETCH_CREDENTIALS_DONE: {
      return {
        ...state,
        credentials: {
          ...state.credentials,
          loading: false,
          data: action.payload,
        },
      }
    }

    case actions.FETCH_CREDENTIALS_ERROR:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_CREDENTIAL_BY_ID:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          loading: true,
        },
      }

    case actions.FETCH_CREDENTIAL_BY_ID_DONE:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          loading: false,
          data: action.payload,
        },
      }

    case actions.FETCH_CREDENTIAL_BY_ID_ERROR:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          loading: false,
          error: action.payload,
        },
      }

    case actions.DELETE_CREDENTIAL_BY_ID:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          loading: true,
        },
      }

    case actions.DELETE_CREDENTIAL_BY_ID_DONE:
      return {
        ...state,
        credentials: {
          ...state.credentials,
          success:
            'Your  cloud provider credential was successfully removed from devopness',
          loading: false,
        },
      }

    case actions.DELETE_CREDENTIAL_BY_ID_ERROR:
      return {
        ...state,
        credentials: {
          ...state.credentials,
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

    case actions.RESET_OPENED_CREDENTIAL_SUCCESS:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          success: null,
        },
      }

    case actions.RESET_OPENED_CREDENTIAL_ERROR:
      return {
        ...state,
        openedCredential: {
          ...state.openedCredential,
          error: null,
        },
      }

    case actions.RESET_OPENED_CREDENTIAL_DATA:
      return {
        ...state,
        openedCredential: initialState.openedCredential,
      }

    default:
      return state
  }
}
