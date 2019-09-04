/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  SELECT_PROJECT,
  CHANGE_CURRENT_PROJECT,
  FETCH_PROJECTS_LIST,
  SET_PROJECTS_LIST,
  SET_ERRORS,
} from './constants'
import get from 'lodash/get'
import pick from 'lodash/pick'

export const initialState = {
  selectedProject: 0,
  openedProject: {
    name: 'My Project',
    avatar: '',
  },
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

    case CHANGE_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...pick(action.payload, ['name', 'avatar']),
        },
      }

    case SELECT_PROJECT:
      return {
        ...state,
        // payload -> project lists index
        selectedProject: action.payload,
        openedProject: get(state.projectsList, action.payload, state.openedProject),
      }

    default:
      return state
  }
}
