/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as constants from './constants'

export const initialState = {
  actions: [],
  errors: [],
  isPolling: false,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case constants.SET_ACTION_LIST:
      return {
        ...state,
        actions: action.payload
      }

    case constants.SET_ERROR_LIST:
      return {
        ...state,
        errors: [
          ...state.errors,
          action.payload,
        ]
      }

    case constants.START_POLLING:
      return {
        ...state,
        isPolling: true,
      }

    case constants.STOP_POLLING:
      return {
        ...state,
        isPolling: false,
      }

    default:
      return state
  }
}
