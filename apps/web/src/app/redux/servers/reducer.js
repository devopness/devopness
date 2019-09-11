/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  SET_ERRORS,
  CREATE_SERVER_DONE,
  GET_SERVER_COMMAND_DONE,
  START_STATUS_POOLING,
  STOP_STATUS_POOLING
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
  isPooling: false,
}

export default (state = initialState, action) => {
  switch (action.type) {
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

    case GET_SERVER_COMMAND_DONE:
      return {
        ...state,
        loading: { serverCommand: false },
        openedServer: {
          ...state.openedServer,
          ...pick(action.payload, ['connect_command'])
        },
      }

    case START_STATUS_POOLING:
      return {
        ...state,
        isPooling: true,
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
