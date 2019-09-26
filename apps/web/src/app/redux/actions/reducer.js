/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  actions: {
    data: null,
    error: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_ACTIONS:
      return {
        actions: {
          ...state.actions,
          loading: true,
        }
      }

    case actions.FETCH_ACTIONS_ERROR:
      return {
        actions: {
          ...state.actions,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_ACTIONS_DONE:
      return {
        actions: {
          ...state.actions,
          data: action.payload,
          loading: false,
        }
      }

    case actions.RESET_ACTIONS_ERROR:
      return {
        actions: {
          ...state.actions,
          error: null,
        }
      }

    default:
      return state
  }
}
