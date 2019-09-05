/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  SET_ERRORS,
  CREATE_SERVER,
  CREATE_SERVER_DONE,
} from './constants'

export const initialState = {
  serversList: null,
  loading: {
    serversList: true
  },
  errorResponse: null,
  command: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case CREATE_SERVER:
      return {
        ...state,
        serversList: [
          { ...action.payload }
        ],
        loading: { serversList: true },
      }

    case CREATE_SERVER_DONE:
      return {
        ...state,
        loading: {
          serversList: false,
        },
        command: action.payload,
      }

    case SET_ERRORS:
      return {
        ...state,
        errorResponse: action.payload,
        loading: {
          serversList: false,
        },
      }

    default:
      return state
  }
}
