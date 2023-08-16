/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'
import * as actions from './constants'

export interface InitialStateNetwork {
  network: GenericDataList<SdkModels.NetworkRule>
  openedNetworkRule: GenericData<SdkModels.NetworkRule>
}

export const initialState: InitialStateNetwork = {
  network: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedNetworkRule: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateNetwork = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID:
      return {
        ...state,
        network: {
          ...state.network,
          loading: true,
        },
      }

    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        network: {
          ...state.network,
          error: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE:
      return {
        ...state,
        network: {
          ...state.network,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_NETWORK_RULE_BY_ID:
      return {
        ...state,
        openedNetworkRule: {
          ...state.openedNetworkRule,
          loading: true,
        },
      }

    case actions.FETCH_NETWORK_RULE_BY_ID_DONE:
      return {
        ...state,
        openedNetworkRule: {
          ...state.openedNetworkRule,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_NETWORK_RULE_BY_ID_ERROR:
      return {
        ...state,
        openedNetworkRule: {
          ...state.openedNetworkRule,
          error: action.payload.data,
          loading: false,
        },
      }

    case actions.RESET_NETWORK_RULES_ERROR:
      return {
        ...state,
        network: {
          ...state.network,
          error: null,
        },
      }

    case actions.RESET_NETWORK_RULES_SUCCESS:
      return {
        ...state,
        network: {
          ...state.network,
          success: null,
        },
      }

    case actions.RESET_NETWORK_RULES_DATA:
      return {
        ...state,
        network: initialState.network,
      }

    case actions.RESET_OPENED_NETWORK_RULES_ERROR:
      return {
        ...state,
        openedNetworkRule: {
          ...state.openedNetworkRule,
          error: null,
        },
      }

    case actions.RESET_OPENED_NETWORK_RULES_SUCCESS:
      return {
        ...state,
        openedNetworkRule: {
          ...state.openedNetworkRule,
          success: null,
        },
      }

    case actions.RESET_OPENED_NETWORK_RULES_DATA:
      return {
        ...state,
        openedNetworkRule: initialState.openedNetworkRule,
      }

    default:
      return state
  }
}
