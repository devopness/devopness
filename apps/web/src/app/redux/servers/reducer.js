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
  openedServer: {
    id: null,
    hostname: null,
    port: null,
    ip: null,
    connect_command: null,
  },
  loading: {
    serverCreation: true,
    serverCommand: true,
    serverConfig: true
  },
  errorResponse: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case CREATE_SERVER:
      return {
        ...state,
      }

    case CREATE_SERVER_DONE:
      return {
        ...state,
        loading: {
          ...state.loading,
          serverCreation: false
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
          serverCreation: false,
        },
      }

    case GET_SERVER_COMMAND:
      return {
        ...state,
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
