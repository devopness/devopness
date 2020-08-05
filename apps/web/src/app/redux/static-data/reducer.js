/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  staticData: {
    data: null,
    error: null,
    success: null,
    loading: false,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_STATIC_DATA:
      return {
        ...state,
        staticData: {
          ...state.staticData,
          loading: true,
        }
      }

    case actions.FETCH_STATIC_DATA_SUCCESS:
      return {
        ...state,
        staticData: {
          ...state.staticData,
          data: action.payload.language_runtimes,
          success: null,
          loading: false,
        }
      }

    case actions.FETCH_STATIC_DATA_ERROR:
      return {
        ...state,
        staticData: {
          ...state.staticData,
          error: action.payload,
          loading: false,
        }
      }

    default:
      return state
  }
}
