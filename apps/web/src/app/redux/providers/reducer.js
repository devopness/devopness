/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import get from 'lodash/get'

import * as actions from './constants'

export const initialState = {
  providers: {
    data: null,
  },
  openedProvider: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SELECT_PROVIDER:
      return {
        ...state,
        openedProject: {
          ...get(state.providers.data, action.payload, state.openedProvider),
        },
      }

    case actions.SET_PROVIDERS:
      return {
        providers: {
          ...state.providers,
          data: action.payload
        }
      }

    default:
      return state
  }
}
