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
    case actions.FETCH_PROVIDER_BY_ID:
    case actions.DELETE_PROVIDER_BY_ID:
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

    case actions.FETCH_PROVIDER_BY_ID_DONE:
      return {
        providers: {
          ...state.providers,
          loading: false,
          success: null,
        },
        openedProvider: {
          data: action.payload,
        },
      }

    case actions.DELETE_PROVIDER_BY_ID_DONE:
      return {
        providers: {
          ...state.providers,
          loading: false,
          success: 'Source Provider successfully deleted',
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.FETCH_PROVIDERS_ERROR:
    case actions.FETCH_PROVIDER_BY_ID_ERROR:
    case actions.DELETE_PROVIDER_BY_ID_ERROR:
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

    case actions.RESET_PROVIDER_DATA:
      return {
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

    case actions.RESET_PROVIDER_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          error: null,
        }
      }

    case actions.RESET_PROVIDER_SUCCESS:
      return {
        ...state,
        providers: {
          ...state.providers,
          success: null,
        }
      }

    default:
      return state
  }
}
