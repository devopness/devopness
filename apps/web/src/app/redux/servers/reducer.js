/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  CREATE_SERVER,
  CREATE_SERVER_DONE,
  CREATE_SERVER_ERROR,
  GET_CONNECTION_COMMAND,
  GET_CONNECTION_COMMAND_DONE,
  GET_CONNECTION_COMMAND_ERROR,
  START_STATUS_POOLING,
  STOP_STATUS_POOLING,
  FETCH_SERVERS,
  FETCH_SERVERS_DONE,
  FETCH_SERVERS_ERROR,
} from './constants'
import pick from 'lodash/pick'

export const initialState = {
  isPooling: false,
  openedServer: {
    id: null,
    hostname: null,
    port: null,
    ip: null,
    connect_command: null,
  },
  createServerReq: {
    data: null,
    isLoading: false,
    error: null,
  },
  connectionCommand: {
    data: null,
    isLoading: false,
    error: null,
  },
  serversList: {
    data: null,
    loading: false,
    error: null,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case CREATE_SERVER:
      return {
        ...state,
        createServerReq: {
          loading: true,
        },
      }

    case FETCH_SERVERS:
      return {
        ...state,
        serversList: {
          ...state.serversList,
          loading: true,
        }
      }

    case FETCH_SERVERS_DONE:
      return {
        ...state,
        openedServer: action.payload[0] || initialState.openedServer,
        serversList: {
          ...state.serversList,
          data: action.payload,
          loading: false,
        }
      }

    case FETCH_SERVERS_ERROR:
      return {
        ...state,
        serversList: {
          ...state.serversList,
          error: action.payload,
          loading: false,
        }
      }

    case GET_CONNECTION_COMMAND:
      return {
        ...state,
        connectionCommand: {
          loading: true,
        },
      }

    case CREATE_SERVER_DONE:
      return {
        ...state,
        createServerReq: {
          data: action.payload,
          loading: false,
        },
        openedServer: {
          ...state.openedServer,
          ...action.payload
        },
      }

    case CREATE_SERVER_ERROR:
      return {
        ...state,
        createServerReq: {
          error: action.payload,
          loading: false,
        },
        openedServer: {
          ...state.openedServer,
          ...action.payload
        },
      }

    case GET_CONNECTION_COMMAND_DONE:
      return {
        ...state,
        connectionCommand: {
          data: action.payload,
          loading: false,
        },
        openedServer: {
          ...state.openedServer,
          ...pick(action.payload, ['connect_command'])
        },
      }

    case GET_CONNECTION_COMMAND_ERROR:
      return {
        ...state,
        connectionCommand: {
          error: action.payload,
          loading: false,
        },
        openedServer: {
          ...state.openedServer,
          ...pick(action.payload, ['connect_command'])
        },
      }

    case START_STATUS_POOLING:
      return {
        ...state,
        isPooling: false,
      }

    case STOP_STATUS_POOLING:
      return {
        ...state,
        isPooling: false,
      }

    default:
      return state
  }
}
