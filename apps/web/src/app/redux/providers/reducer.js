/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
// import last from 'lodash/last'

import * as actions from './constants'

export const initialState = {
  providers: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
  openedProvider: {
    data: null,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_PROVIDERS:
      return {
        providers: {
          ...state.providers,
          loading: true,
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.FETCH_PROVIDERS_DONE:
      return {
        providers: {
          ...state.providers,
          data: action.payload,
          loading: false,
          success: null,
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.FETCH_PROVIDERS_ERROR:
      return {
        providers: {
          ...state.providers,
          loading: false,
          error: action.payload
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }
    default:
      return state
  }
}
