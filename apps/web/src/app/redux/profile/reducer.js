/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  FETCH_PROFILE,
  FETCH_PROFILE_DONE,
  FETCH_PROFILE_ERROR,
} from './constants'

export const initialState = {
  profile: {
    data: null,
    loading: true,
    errors: null,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROFILE:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: true,
        },
      }

    case FETCH_PROFILE_DONE:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: false,
          data: action.payload,
        },
      }

    case FETCH_PROFILE_ERROR:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: false,
          errors: action.payload,
        },
      }

    default:
      return state
  }
}
