/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  SELECT_PROJECT,
  UPSERT_PROJECT_DONE,
  UPSERT_APPLICATION_DONE,
  CHANGE_CURRENT_PROJECT,
  FETCH_PROJECTS_LIST,
  FETCH_PROJECTS_LIST_DONE,
  FETCH_APPLICATIONS_LIST,
  FETCH_APPLICATIONS_LIST_DONE,
  SET_ERRORS,
  RESET_PROJECTS,
  RESET_CURRENT_PROJECT,
} from './constants'

import get from 'lodash/get'
import pick from 'lodash/pick'

export const initialState = {
  selectedProject: null,
  openedProject: {
    name: null,
    logo_url: null,
    logo_image: null,
    type: 'php-laravel',
    isNameValid: false,
    applications: null,
  },
  imageCache: {
    name: null,
    logo_image: null,
  },
  projectsList: null,
  loading: {
    projectsList: true,
    projectApplication: false,
  },
  errorResponse: null,
}

const upsertListItem = (item, state) => {
  if (!Object.keys(item).length) {
    return state.projectsList
  }

  const hasItem = state.projectsList
    .map(item => item.id)
    .includes(item.id)

  return hasItem
    ? state.projectsList
      .map((project) => project.id === item.id
        ? item
        : project
      )
    : [...state.projectsList, item]
}

const checkImageUpload = (payload, openedProject) => {
  const newImageUploaded = payload && payload.logo_image
  return newImageUploaded
    ? {
      name: openedProject.name,
      logo_image: payload.logo_image
    }
    : initialState.imageCache
}

export default (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_LIST:
      return {
        ...state,
        loading: {
          ...state.loading,
          projectsList: true
        },
      }

    case FETCH_PROJECTS_LIST_DONE:
      return {
        ...state,
        projectsList: action.payload,
        // TODO put loader
        loading: {
          ...state.loading,
          projectsList: false
        },
      }

    case SET_ERRORS:
      return {
        ...state,
        errorResponse: action.payload,
        loading: {
          ...state.loading,
          projectsList: false,
        },
      }

    case CHANGE_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...pick(action.payload, ['name', 'logo_url', 'logo_image']),
        },
        imageCache: checkImageUpload(action.payload, state.openedProject),
      }

    case RESET_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: initialState.openedProject,
      }

    case SELECT_PROJECT:
      return {
        ...state,
        // payload -> project lists index
        selectedProject: action.payload,
        openedProject: {
          ...state.openedProject,
          ...get(state.projectsList, action.payload, state.openedProject),
        },
      }

    case UPSERT_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...action.payload,
          isNameValid: true
        },
        projectsList: upsertListItem(action.payload, state),
      }

    case UPSERT_APPLICATION_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          applications: action.payload
        },
        loading: {
          ...state.loading,
          projectApplication: false
        }
      }

    case FETCH_APPLICATIONS_LIST:
      return {
        ...state,
        loading: {
          ...state.loading,
          projectApplication: true
        }
      }
    case FETCH_APPLICATIONS_LIST_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          applications: action.payload
        },
        loading: {
          ...state.loading,
          projectApplication: false
        }
      }

    case RESET_PROJECTS:
      return {
        ...initialState
      }

    default:
      return state
  }
}
