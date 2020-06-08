/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  daemons: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DAEMONS:
    case actions.DELETE_DAEMONS:
    case actions.FETCH_DAEMONS_BY_PROJECT_ID:
      return {
        daemons: {
          ...state.daemons,
          loading: true,
        }
      }
    case actions.SET_DAEMONS:
      return {
        daemons: {
          ...state.daemons,
          data: action.payload
        }
      }

    case actions.ADD_DAEMONS_ERROR:
    case actions.FETCH_DAEMONS_BY_PROJECT_ID_ERROR:
    case actions.DELETE_DAEMONS_ERROR:
      return {
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_DONE:
      return {
        daemons: {
          ...state.daemons,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_DAEMONS_DONE:
      return {
        daemons: {
          ...state.daemons,
          data: state.daemons.data
            .filter(ssh => ssh.id !== action.payload),
          loading: false,
          success: 'Daemon successfully deleted'
        }
      }

    case actions.ADD_DAEMONS_DONE:
      return {
        daemons: {
          ...state.daemons,
          loading: false,
          success: 'Adding daemon, please wait',
        }
      }

    case actions.RESET_DAEMONS_ERROR:
      return {
        daemons: {
          ...state.daemons,
          error: null,
        }
      }

    case actions.RESET_DAEMONS_SUCCESS:
      return {
        daemons: {
          ...state.daemons,
          success: null,
        }
      }

    default:
      return state
  }
}
