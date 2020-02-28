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
  FETCH_SERVERS_BY_PROJECT_ID,
  FETCH_SERVERS_BY_PROJECT_ID_DONE,
  FETCH_SERVERS_BY_PROJECT_ID_ERROR,
  RESET_OPENED_SERVER,
} from './constants'

import { pick, last, get } from 'lodash'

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
  serversList: {
    data: null,
    loading: false,
    error: null,
  }
}

const checkPendingServers = (state) => {
  const lastDeploy = last(state)
  const lastDeployAction = lastDeploy && lastDeploy.actions && last(lastDeploy.actions)
  const serverStatus = get(lastDeployAction, 'status', null)
  const currentStep = get(lastDeployAction, 'current_step', null)
  return (currentStep < 12 || serverStatus === 'pending')
    ? lastDeploy
    : initialState.openedServer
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

    case FETCH_SERVERS_BY_PROJECT_ID:
      return {
        ...state,
        serversList: {
          ...state.serversList,
          loading: true,
        }
      }

    case FETCH_SERVERS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        serversList: {
          ...state.serversList,
          data: action.payload,
          loading: false,
        },
        openedServer: checkPendingServers(action.payload)
      }

    case FETCH_SERVERS_BY_PROJECT_ID_ERROR:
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

    case RESET_OPENED_SERVER:
      return {
        ...state,
        connectionCommand: initialState.connectionCommand,
        openedServer: initialState.openedServer,
        serversList: initialState.serversList,
        createServerReq: initialState.createServerReq,
      }
    default:
      return state
  }
}
