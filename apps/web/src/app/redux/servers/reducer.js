/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import last from 'lodash/last'

import {
  SET_SERVERS,
  CREATE_SERVER,
  CREATE_SERVER_DONE,
  CREATE_SERVER_ERROR,
  GET_CONNECTION_COMMAND,
  GET_CONNECTION_COMMAND_DONE,
  GET_CONNECTION_COMMAND_ERROR,
  FETCH_SERVERS_BY_PROJECT_ID,
  FETCH_SERVERS_BY_PROJECT_ID_DONE,
  FETCH_SERVERS_BY_PROJECT_ID_ERROR,
  SELECT_OPENED_SERVER,
  RESET_OPENED_SERVER,
} from './constants'

import { pick } from 'lodash'

export const initialState = {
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
  servers: {
    data: null,
    loading: true,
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
    case SET_SERVERS:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        }
      }
    case FETCH_SERVERS_BY_PROJECT_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case FETCH_SERVERS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        },
      }

    case FETCH_SERVERS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        servers: {
          ...state.servers,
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

    case SELECT_OPENED_SERVER:
      const selectedServer = last(state.servers.data.filter(server => server.id === action.payload))
      return {
        ...state,
        openedServer: {
          ...selectedServer
        }
      }

    case RESET_OPENED_SERVER:
      return {
        ...state,
        connectionCommand: initialState.connectionCommand,
        openedServer: initialState.openedServer,
        servers: initialState.servers,
        createServerReq: initialState.createServerReq,
      }
    default:
      return state
  }
}
