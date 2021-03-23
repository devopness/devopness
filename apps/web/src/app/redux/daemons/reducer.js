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
  openedDaemon: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_DAEMON_BY_ID:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          loading: true,
        },
      }

    case actions.FETCH_DAEMON_BY_ID_DONE:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_DAEMON_BY_ID_ERROR:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID:
    case actions.FETCH_LIST_ENVIRONMENT_DAEMONS:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        },
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_DONE:
    case actions.FETCH_LIST_ENVIRONMENT_DAEMONS_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_LIST_ENVIRONMENT_DAEMONS_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        },
      }

    case actions.ADD_DAEMONS:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        },
      }

    case actions.ADD_DAEMONS_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          actionId: action.payload.actionId,
          success: 'Adding daemon, please wait.',
          loading: false,
        },
      }

    case actions.ADD_DAEMONS_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_DAEMON:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          success: null,
          loading: true,
        },
      }

    case actions.UPDATE_DAEMON_DONE:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          actionId: action.payload.actionId,
          success: 'Updating daemon, please wait.',
          loading: false,
        },
      }

    case actions.UPDATE_DAEMON_ERROR:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_DAEMON:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          loading: true,
        },
      }

    case actions.DELETE_DAEMON_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_DAEMON_DONE:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          actionId: action.payload.actionId,
          success: 'Removing daemon, please wait.',
          loading: false,
        },
      }

    case actions.RESET_DAEMONS_ERROR:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          error: null,
        },
      }

    case actions.RESET_DAEMONS_SUCCESS:
      return {
        ...state,
        daemons: {
          ...state.daemons,
          success: null,
        },
      }

    case actions.RESET_DAEMONS_DATA:
      return {
        ...state,
        daemons: initialState.daemons,
      }

    case actions.RESET_OPENED_DAEMON_ERROR:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          error: null,
        },
      }

    case actions.RESET_OPENED_DAEMON_SUCCESS:
      return {
        ...state,
        openedDaemon: {
          ...state.openedDaemon,
          success: null,
        },
      }

    case actions.RESET_OPENED_DAEMON_DATA:
      return {
        ...state,
        openedDaemon: initialState.openedDaemon,
      }

    default:
      return state
  }
}
