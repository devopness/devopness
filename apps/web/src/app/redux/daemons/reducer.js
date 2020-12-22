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
    loading: false,
  },
  openedDaemons: {
    data: null,
    error: null,
    success: null,
    loading: false,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_DAEMON_BY_ID:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          loading: true,
        }
      }

    case actions.FETCH_DAEMON_BY_ID_DONE:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DAEMON_BY_ID_ERROR:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        }
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        }
      }

    case actions.ADD_DAEMONS:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        }
      }

    case actions.ADD_DAEMONS_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          success: 'Adding daemon, please wait',
          loading: false,
        }
      }

    case actions.ADD_DAEMONS_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        }
      }

    case actions.UPDATE_DAEMON:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          success: null,
          loading: true
        }
      }

    case actions.UPDATE_DAEMON_DONE:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          success: 'Daemon was successfully update!',
          loading: false
        }
      }

    case actions.UPDATE_DAEMON_ERROR:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          error: action.payload,
          loading: false
        }
      }

    case actions.DELETE_DAEMON:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        }
      }

    case actions.DELETE_DAEMON_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_DAEMON_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          success: 'Daemon successfully deleted',
          loading: false,
        }
      }

    case actions.RESET_DAEMONS_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: null,
        }
      }

    case actions.RESET_DAEMONS_SUCCESS:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          success: null,
        }
      }

    case actions.RESET_DAEMONS_DATA:
      return {
        ...state,
        daemons: initialState.daemons
      }

    case actions.RESET_OPENED_DAEMON_ERROR:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          error: null,
        }
      }

    case actions.RESET_OPENED_DAEMON_SUCCESS:
      return {
        ...state,
        openedDaemons: {
          ...state.openedDaemons,
          success: null,
        }
      }

    case actions.RESET_OPENED_DAEMON_DATA:
      return {
        ...state,
        openedDaemons: initialState.openedDaemons
      }

    default:
      return state
  }
}
