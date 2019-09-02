/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  FETCH_PROJECTS_LIST,
  SET_PROJECTS_LIST,
  SET_ERRORS,
} from './constants'

export const initialState = {
  projectsList: null,
  loading: { projectsList: false },
  errorResponse: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_LIST:
      return {
        ...state,
        loading: { projectsList: true },
      }

    case SET_PROJECTS_LIST:
      return {
        ...state,
        projectsList: action.payload,
        loading: { projectsList: false },
      }

    case SET_ERRORS:
      return {
        ...state,
        errorResponse: action.payload,
        loading: {
          projectsList: false,
        },
      }

    default:
      return state
  }
}
