/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as constants from './constants'

export const initialState = {
  actions: {
    isPolling: false,
    data: null,
    loading: false,
    errors: null
  },
  openedAction: {
    isPolling: false,
    data: null,
    loading: false,
    errors: null
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case constants.START_POLLING:
      return {
        ...state,
        actions: {
          ...state.actions,
          isPolling: true,
        }
      }

    case constants.STOP_POLLING:
      return {
        ...state,
        actions: {
          isPolling: false,
          data: null,
          errors: null
        }
      }

    case constants.SET_ACTION_LIST:
      return {
        ...state,
        actions: {
          ...state.actions,
          data: action.payload
        }
      }

    case constants.SET_ERROR_LIST:
      return {
        ...state,
        actions: {
          ...state.actions,
          isPolling: false,
          errors: action.payload
        }
      }

    case constants.START_POLLING_OPENED_ACTION:
      return {
        ...state,
        openedAction: {
          ...state.openedAction,
          isPolling: true,
        }
      }

    case constants.STOP_POLLING_OPENED_ACTION:
      return {
        ...state,
        openedAction: {
          ...state.openedAction,
          isPolling: false,
        }
      }

    case constants.RESET_OPENED_ACTION:
      return {
        ...state,
        openedAction: {
          isPolling: false,
          data: null,
          errors: null
        }
      }

    case constants.SET_OPENED_ACTION:
      return {
        ...state,
        openedAction: {
          ...state.openedAction,
          data: action.payload
        }
      }

    case constants.SET_ERROR_OPENED_ACTION:
      return {
        ...state,
        openedAction: {
          ...state.openedAction,
          errors: action.payload
        }
      }
    default:
      return state
  }
}
