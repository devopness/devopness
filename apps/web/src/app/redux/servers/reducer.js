/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import last from 'lodash/last'
import get from 'lodash/get'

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
  RESET_SERVERS,
  FETCH_SERVER_BY_ID,
  SET_OPENED_SERVER,
  FETCH_SERVER_BY_ID_ERROR,
  DELETE_SERVERS,
  DELETE_SERVERS_ERROR,
  DELETE_SERVERS_DONE,
} from './constants'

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

// TODO check with backend the return of server id within connection command entity GET
// Parse connection command returning server id.
const parseConnectionCommand = (connectionCommand) => {
  return parseInt(connectionCommand.match(/servers\/[0-9]*/g)[0].split('/')[1])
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
    case RESET_SERVERS:
      return {
        ...state,
        servers: initialState.servers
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

    case FETCH_SERVER_BY_ID_ERROR:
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
      const connect_command = get(action.payload, 'connect_command')
      const serverId = parseConnectionCommand(connect_command)
      if (serverId === state.openedServer.id) {
        return {
          ...state,
          openedServer: {
            ...state.openedServer,
            connect_command: connect_command,
          },
        }
      }
      return state

    case GET_CONNECTION_COMMAND_ERROR:
      return {
        ...state,
        connectionCommand: {
          error: action.payload,
          loading: false,
        },
      }

    case DELETE_SERVERS:
    case FETCH_SERVER_BY_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }
    case DELETE_SERVERS_ERROR:
      return {
        ...state,
        servers: {
          ...state.servers,
          error: action.payload,
          loading: false
        }
      }
    case DELETE_SERVERS_DONE:
      return {
        servers: {
          ...state.servers,
          loading: false,
          success: 'Server successfully deleted'
        }
      }
    case SET_OPENED_SERVER:
      return {
        ...state,
        openedServer: {
          ...action.payload
        }
      }

    case SELECT_OPENED_SERVER:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          ...last(
            state.servers.data
              ?.filter(server => {
                return server.id === action.payload
              })
          )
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
