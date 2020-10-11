/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actionCreators from './constants'

export const initialState = {
  openedServer: {
    id: null,
    hostname: null,
    port: null,
    ip: null,
    connect_command: null,
  },
  connectionCommand: {
    data: null,
    isLoading: false,
    error: null,
  },
  servers: {
    data: null,
    loading: true,
    error: null,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actionCreators.FETCH_SERVER_BY_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreators.FETCH_SERVER_BY_ID_DONE:
      return {
        ...state,
        openedServer: {
          ...action.payload
        }
      }

    case actionCreators.FETCH_SERVERS_BY_PROJECT_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreators.FETCH_SERVERS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        },
      }

    case actionCreators.FETCH_SERVER_BY_ID_ERROR:
    case actionCreators.FETCH_SERVERS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        servers: {
          ...state.servers,
          error: action.payload,
          loading: false,
        }
      }

    case actionCreators.CREATE_SERVER:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreators.CREATE_SERVER_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          ...action.payload
        },
        servers: {
          ...state.servers,
          loading: false,
          success: 'Server successfuly created'
        }
      }

    case actionCreators.CREATE_SERVER_ERROR:
      const contentError = action.payload
        ? { error: action.payload }
        : {}
      return {
        ...state,
        servers: {
          ...state.servers,
          ...contentError,
          loading: false
        },
        openedServer: {
          ...state.openedServer,
          ...action.payload
        }
      }

    case actionCreators.GET_CONNECTION_COMMAND:
      return {
        ...state,
        connectionCommand: {
          loading: true,
        },
      }

    case actionCreators.GET_CONNECTION_COMMAND_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          connect_command: action.payload.connect_command,
        },
      }

    case actionCreators.GET_CONNECTION_COMMAND_ERROR:
      return {
        ...state,
        connectionCommand: {
          error: action.payload,
          loading: false,
        },
      }

    case actionCreators.SELECT_OPENED_SERVER:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          ...state.servers.data?.find(server => (server.id === action.payload))
        }
      }

    case actionCreators.RESET_SERVERS:
      return {
        ...state,
        servers: initialState.servers
      }

    case actionCreators.SET_SERVERS:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        }
      }

    case actionCreators.RESET_OPENED_SERVER:
      return {
        ...state,
        connectionCommand: initialState.connectionCommand,
        openedServer: initialState.openedServer,
        servers: initialState.servers,
      }

    default:
      return state
  }
}
