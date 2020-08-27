/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'

import * as actions from './constants'

export interface InitialState {
  network: {
    data: SdkModels.NetworkRule[];
    error?: string | object | undefined | null;
    success?: string | object | undefined | null;
    loading: boolean;
  },
  openedNetworkRule: {
    data: SdkModels.NetworkRule | null
  }
}

export const initialState: InitialState = {
  network: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
  openedNetworkRule: {
    data: null
  }
}

export default (state = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.ADD_NETWORK_RULE:
    case actions.DELETE_NETWORK_RULE:
    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID:
      return {
        network: {
          ...state.network,
          loading: true,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.ADD_NETWORK_RULE_ERROR:
    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR:
    case actions.DELETE_NETWORK_RULE_ERROR:
      return {
        network: {
          ...state.network,
          error: action.payload,
          loading: false,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE:
      return {
        network: {
          ...state.network,
          data: action.payload,
          loading: false,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.FETCH_NETWORK_RULES_BY_ID_DONE:
      return {
        network: {
          ...state.network,
          loading: false,
        },
        openedNetworkRule: {
          data: action.payload,
        }
      }

    case actions.DELETE_NETWORK_RULE_DONE:
      return {
        network: {
          ...state.network,
          loading: false,
          success: 'Network rule successfully deleted'
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.ADD_NETWORK_RULE_DONE:
      return {
        network: {
          ...state.network,
          loading: false,
          success: 'Adding network rule, please wait',
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.SET_NETWORK_RULES:
      return {
        network: {
          ...state.network,
          data: action.payload,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.RESET_NETWORK_RULES_ERROR:
      return {
        network: {
          ...state.network,
          error: null,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.RESET_NETWORK_RULES_SUCCESS:
      return {
        network: {
          ...state.network,
          success: null,
        },
        openedNetworkRule: {
          ...state.openedNetworkRule,
        }
      }

    case actions.RESET_NETWORK_RULES_DATA:
      return {
        network: {
          data: null,
          error: null,
          success: null,
          loading: true,
        },
        openedNetworkRule: {
          data: null,
        }
      }

    default:
      return state
  }
}
