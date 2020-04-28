/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  environments: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
      case actions.DELETE_ENVIRONMENTS:
      case actions.SET_ENVIRONMENTS:
      return {
        ...state,
        environments: {
          ...state.environments,
          data: action.payload,
          loading: false,
        }
      }
    default:
      return state
  }
}
