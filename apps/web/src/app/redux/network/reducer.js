/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  network: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_NETWORK_RULE:
    case actions.DELETE_NETWORK_RULE:
    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID:
      return {
        network: {
          ...state.network,
          loading: true,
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
        }
      }

    case actions.FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE:
      return {
        network: {
          ...state.network,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_NETWORK_RULE_DONE:
      return {
        network: {
          ...state.network,
          data: state.network.data
            .filter(ssh => ssh.id !== action.payload),
          loading: false,
          success: 'Network rule successfully deleted'
        }
      }

    case actions.ADD_NETWORK_RULE_DONE:
      return {
        network: {
          ...state.network,
          data: [
            ...state.network.data,
            action.payload,
          ],
          loading: false,
          success: 'New network rule added',
        }
      }

    case actions.SET_NETWORK_RULES:
      return {
        network: {
          ...state.network,
          data: action.payload,
        }
      }

    case actions.RESET_NETWORK_RULES_ERROR:
      return {
        network: {
          ...state.network,
          error: null,
        }
      }

    case actions.RESET_NETWORK_RULES_SUCCESS:
      return {
        network: {
          ...state.network,
          success: null,
        }
      }

    default:
      return state
  }
}
