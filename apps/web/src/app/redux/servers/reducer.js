/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  SET_ERRORS,
  CREATE_SERVER,
  CREATE_SERVER_DONE,
  GET_SERVER_COMMAND,
  GET_SERVER_COMMAND_DONE,
} from './constants'
import pick from 'lodash/pick'

export const initialState = {
  selectedServer: 0,
  serversList: null,
  openedServer: {
    serverId: null,
    hostname: null,
    port: null,
    ip: null,
    connect_command: null,
  },
  loading: {
    serversList: false,
    serverCommand: false,
  },
  errorResponse: null,
  command: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case CREATE_SERVER:
      return {
        ...state,
        loading: { serversList: true },
      }

    case CREATE_SERVER_DONE:
      return {
        ...state,
        loading: {
          serversList: false,
        },
        openedServer: {
          ...state.openedServer,
          ...action.payload
        },
      }

    case SET_ERRORS:
      return {
        ...state,
        errorResponse: action.payload,
        loading: {
          serversList: false,
        },
      }

    case GET_SERVER_COMMAND:
      return {
        ...state,
        loading: { serverCommand: true },
      }

    case GET_SERVER_COMMAND_DONE:
      return {
        ...state,
        loading: { serverCommand: false },
        openedServer: {
          ...state.openedServer,
          ...pick(action.payload, ['connect_command'])
        },
      }

    default:
      return state
  }
}
