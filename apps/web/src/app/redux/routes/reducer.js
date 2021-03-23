/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  routes: {
    path: null,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SET_PATH:
      return {
        routes: {
          ...state.routes,
          path: action.payload,
        },
      }

    default:
      return state
  }
}
