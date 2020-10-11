/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import last from 'lodash/last'
import get from 'lodash/get'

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

// TODO check with backend the return of server id within connection command entity GET
// Parse connection command returning server id.
const parseConnectionCommand = (connectionCommand) => {
  return parseInt(connectionCommand.match(/servers\/[0-9]*/g)[0].split('/')[1])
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

    case actionCreators.GET_CONNECTION_COMMAND_ERROR:
      return {
        ...state,
        connectionCommand: {
          error: action.payload,
          loading: false,
        },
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

    case actionCreators.SELECT_OPENED_SERVER:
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

    case actionCreators.RESET_SERVERS:
      return {
        ...state,
        servers: initialState.servers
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
